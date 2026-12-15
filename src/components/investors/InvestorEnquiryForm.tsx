import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, Handshake, Loader2, Lock } from 'lucide-react';
import {
  BUDGETS,
  COUNTRIES,
  DIAL_CODES,
  FIELD_ORDER,
  INTEREST_AREAS,
  INVESTOR_CATEGORIES,
  MESSAGE_MAX,
  emptyEnquiry,
  validateAll,
  validateField,
  type EnquiryInput,
  type FieldErrors,
  type FieldName,
  type InterestArea,
} from '../../lib/investor/enquiry';
import { rememberSent, sentBefore, submitEnquiry } from '../../lib/investor/submit';
import { useTheme } from '../../lib/theme';
import { irContact } from '../../data/investors';
import { Reveal } from '../ui/motion';
import AlreadySentPopup from './AlreadySentPopup';
import HandshakeStage, { type StageStatus } from './HandshakeStage';
import { warmHandshake } from './HandshakeVideo';
import Turnstile, { TURNSTILE_SITE_KEY } from './Turnstile';
import { IrHeading, useEnquiry } from './shared';

type Values = Omit<EnquiryInput, 'elapsedMs'>;
const MIN_STAGE_MS = 1100; // let the hands reach in before the answer is shown
const wait = (ms: number) => new Promise((r) => window.setTimeout(r, ms));

function Field({ id, label, required, error, hint, children, className = '' }: { id: string; label: string; required?: boolean; error?: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-[13px] font-semibold">
        <span>
          {label}
          {required ? (
            <span className="ml-0.5 text-accent-text" aria-hidden="true">
              *
            </span>
          ) : (
            <span className="ml-1.5 font-normal text-faint">(optional)</span>
          )}
        </span>
        {hint && <span className="text-[12px] font-normal text-faint">{hint}</span>}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p id={`${id}-error`} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="flex items-start gap-1.5 overflow-hidden pt-2 text-[13px] text-[#b68b78]">
            <AlertCircle size={14} className="mt-[2px] shrink-0" aria-hidden="true" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function InvestorEnquiryForm() {
  const { preset } = useEnquiry();
  const theme = useTheme();
  const [values, setValues] = useState<Values>(emptyEnquiry);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [codeTouched, setCodeTouched] = useState(false);
  const [stage, setStage] = useState<StageStatus | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [reference, setReference] = useState('');
  const [lastSent, setLastSent] = useState<{ name: string; reference: string } | null>(null);
  /** Set when this email address has already sent an enquiry: noted in the form, and in a popup until it is closed. */
  const [duplicate, setDuplicate] = useState<{ email: string; reference: string } | null>(null);
  const [popup, setPopup] = useState(false);
  const [token, setToken] = useState('');
  const [tsReset, setTsReset] = useState(0);
  const [highlight, setHighlight] = useState(false);
  const startedAt = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const sentName = useRef('');

  // a card elsewhere on the page chose a category or interest
  useEffect(() => {
    if (!preset) return;
    setValues((v) => ({
      ...v,
      category: preset.category ?? v.category,
      interests: preset.interests ? Array.from(new Set([...v.interests, ...preset.interests])) : v.interests,
      country: preset.category === 'nri' && v.country === 'India' ? '' : v.country,
    }));
    if (preset.category) setErrors((e) => ({ ...e, category: undefined }));
    setHighlight(true);
    const t = window.setTimeout(() => setHighlight(false), 1600);
    return () => window.clearTimeout(t);
  }, [preset]);

  const set = useCallback(<K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => {
      const next = { ...v, [key]: value };
      // revalidate a field the visitor has already left, as they correct it
      if (touched[key as FieldName]) setErrors((e) => ({ ...e, [key]: validateField(key as FieldName, next) }));
      if (key === 'countryCode' && touched.phone) setErrors((e) => ({ ...e, phone: validateField('phone', next) }));
      return next;
    });
  }, [touched]);

  const showAlreadySent = (reference: string) => {
    setDuplicate({ email: values.email.trim().toLowerCase(), reference: reference === '-' ? '' : reference });
    setPopup(true);
  };

  // tell a returning visitor as soon as they leave the email field, before they fill in the rest again
  const blurEmail = () => {
    blur('email');
    const earlier = sentBefore(values.email);
    if (earlier && duplicate?.email !== values.email.trim().toLowerCase()) showAlreadySent(earlier);
  };

  const blur = (name: FieldName) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((e) => ({ ...e, [name]: validateField(name, values) }));
  };

  const onCountry = (name: string) => {
    const dial = COUNTRIES.find((c) => c.name === name)?.dial;
    setValues((v) => ({ ...v, country: name, countryCode: !codeTouched && dial ? dial : v.countryCode }));
    if (touched.phone) setErrors((e) => ({ ...e, phone: validateField('phone', { ...values, country: name, countryCode: !codeTouched && dial ? dial : values.countryCode }) }));
  };

  const toggleInterest = (val: InterestArea) => set('interests', values.interests.includes(val) ? values.interests.filter((i) => i !== val) : [...values.interests, val]);

  const send = async () => {
    setSubmitting(true);
    setServerError('');
    setStage('sending');
    sentName.current = values.fullName;
    const payload: EnquiryInput = { ...values, elapsedMs: Date.now() - startedAt.current, ...(TURNSTILE_SITE_KEY ? { turnstileToken: token } : {}) };
    const [result] = await Promise.all([submitEnquiry(payload), wait(MIN_STAGE_MS)]);
    setSubmitting(false);
    if (result.ok) {
      rememberSent(values.email, result.reference);
      setReference(result.reference);
      setLastSent({ name: values.fullName, reference: result.reference });
      setStage('success');
      setValues(emptyEnquiry());
      setTouched({});
      setErrors({});
      setCodeTouched(false);
      startedAt.current = Date.now();
    } else if (result.duplicate) {
      rememberSent(values.email, '-');
      setStage(null);
      showAlreadySent('-');
    } else {
      setServerError(result.message);
      if (result.fieldErrors) setErrors(result.fieldErrors);
      setStage('error');
    }
    if (TURNSTILE_SITE_KEY) {
      setToken('');
      setTsReset((n) => n + 1);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const all = validateAll(values);
    setErrors(all);
    setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])));
    const firstBad = FIELD_ORDER.find((f) => all[f]);
    if (firstBad) {
      const el = document.getElementById(firstBad === 'interests' ? 'ir-interest-residential' : `ir-${firstBad}`);
      el?.focus();
      el?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    // one enquiry per email address; a failed attempt is never recorded, so it can be sent again
    const earlier = sentBefore(values.email);
    if (earlier) {
      showAlreadySent(earlier);
      return;
    }
    if (TURNSTILE_SITE_KEY && !token) {
      setServerError('Please complete the security check above the button.');
      return;
    }
    void send();
  };

  const closeStage = () => {
    const wasError = stage === 'error';
    setStage(null);
    if (wasError) {
      const firstBad = FIELD_ORDER.find((f) => errors[f]);
      window.setTimeout(() => document.getElementById(firstBad ? `ir-${firstBad}` : 'ir-submit')?.focus(), 50);
    }
  };

  const closePopup = () => {
    setPopup(false);
    window.setTimeout(() => document.getElementById('ir-email')?.focus({ preventScroll: true }), 50);
  };

  const aria = (name: FieldName) => ({
    'aria-invalid': errors[name] ? (true as const) : undefined,
    'aria-describedby': errors[name] ? `ir-${name}-error` : undefined,
  });
  const errorCount = Object.values(errors).filter(Boolean).length;
  const showDuplicate = !!duplicate && duplicate.email === values.email.trim().toLowerCase();

  return (
    <section id="ir-enquiry" aria-labelledby="ir-enquiry-title" className="relative overflow-hidden bg-surface py-24 md:py-32">
      <div aria-hidden="true" className="ir-drift pointer-events-none absolute -bottom-40 -left-40 h-[520px] w-[520px] rounded-full opacity-80 blur-3xl" style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }} />
      <div className="gutter relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <IrHeading index="08" label="Investor Enquiry" text="Be Part of _Our Growth Journey._" id="ir-enquiry-title" />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[44ch] text-[17px] leading-relaxed text-muted">
              Connect with i5 Groups to discuss your investment interests, business opportunities and strategic collaborations.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="mt-8 space-y-4 text-[15px]">
              {['A response from the Investor Relations team', 'Virtual consultations for NRIs, across time zones', 'Your details used only to respond to your enquiry'].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#8c6452] text-white">
                    <Check size={13} aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex items-center gap-4 rounded-2xl border border-line bg-[var(--ir-panel)] p-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#51413b] text-[#ecdcd3]">
                <Handshake size={22} aria-hidden="true" />
              </span>
              <p className="text-[14px] leading-snug text-muted">
                Prefer to talk now? Call <a href={irContact.phone.href} className="font-semibold text-fg underline-offset-2 hover:underline">{irContact.phone.label}</a> or email{' '}
                <a href={`mailto:${irContact.email}`} className="font-semibold break-all text-fg underline-offset-2 hover:underline">
                  {irContact.email}
                </a>
                .
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form
            ref={formRef}
            onFocus={warmHandshake}
            noValidate
            onSubmit={onSubmit}
            aria-describedby="ir-form-note"
            className={`relative rounded-[28px] border bg-[var(--ir-panel)] p-6 shadow-[0_40px_80px_-50px_rgba(81,65,59,0.55)] transition-[border-color,box-shadow] duration-700 sm:p-8 md:p-10 ${highlight ? 'border-[#8c6452] shadow-[0_0_0_6px_var(--glow)]' : 'border-line'}`}
          >
            <AnimatePresence>
              {lastSent && stage === null && !showDuplicate && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                  <p role="status" className="mb-6 flex items-start gap-3 rounded-2xl bg-[#7bb662]/12 p-4 text-[14px] leading-snug">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#4f8f36]" aria-hidden="true" />
                    <span>
                      Thank you, {lastSent.name.split(' ')[0]}. Your enquiry was received (reference <strong className="font-semibold tabular-nums">{lastSent.reference}</strong>). Our Investor Relations team will contact you shortly.
                    </span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {duplicate && showDuplicate && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                  <p role="status" className="mb-6 flex items-start gap-3 rounded-2xl border border-[#c9a08c]/40 bg-[#c9a08c]/12 p-4 text-[14px] leading-snug">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#8c6452]" aria-hidden="true" />
                    <span>
                      We have already received an enquiry from <strong className="font-semibold break-all">{duplicate.email}</strong>
                      {duplicate.reference && (
                        <>
                          {' '}
                          (reference <strong className="font-semibold tabular-nums">{duplicate.reference}</strong>)
                        </>
                      )}
                      . Please wait, our MD will reply and talk to you. To add anything, call{' '}
                      <a href={irContact.phone.href} className="font-semibold underline underline-offset-2">
                        {irContact.phone.label}
                      </a>
                      .
                    </span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {errorCount > 0 && Object.keys(touched).length === FIELD_ORDER.length && (
              <p role="alert" className="mb-6 flex items-center gap-2 rounded-2xl bg-[#b68b78]/10 p-4 text-[14px] text-[#b68b78]">
                <AlertCircle size={17} aria-hidden="true" />
                Please check the {errorCount === 1 ? 'highlighted field' : `${errorCount} highlighted fields`}.
              </p>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="ir-fullName" label="Full name" required error={errors.fullName} className="sm:col-span-2">
                <input id="ir-fullName" name="name" type="text" autoComplete="name" maxLength={80} className="ir-field" value={values.fullName} onChange={(e) => set('fullName', e.target.value)} onBlur={() => blur('fullName')} {...aria('fullName')} required />
              </Field>

              <Field id="ir-email" label="Email address" required error={errors.email} className="sm:col-span-2">
                <input id="ir-email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={254} placeholder="name@example.com" className="ir-field" value={values.email} onChange={(e) => set('email', e.target.value)} onBlur={blurEmail} {...aria('email')} required />
              </Field>

              <Field id="ir-countryCode" label="Country code" required error={errors.countryCode}>
                <select
                  id="ir-countryCode"
                  name="country-code"
                  autoComplete="tel-country-code"
                  className="ir-field"
                  value={values.countryCode}
                  onChange={(e) => {
                    setCodeTouched(true);
                    set('countryCode', e.target.value);
                  }}
                  onBlur={() => blur('countryCode')}
                  {...aria('countryCode')}
                  required
                >
                  {DIAL_CODES.map((d) => (
                    <option key={d.code + d.label} value={d.code}>
                      {d.code} · {d.label}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id="ir-phone" label="Contact number" required error={errors.phone} hint="Without the country code">
                <input id="ir-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel-national" maxLength={20} placeholder={values.countryCode === '+91' ? '98765 43210' : ''} className="ir-field" value={values.phone} onChange={(e) => set('phone', e.target.value.replace(/[^\d\s\-()]/g, ''))} onBlur={() => blur('phone')} {...aria('phone')} required />
              </Field>

              <Field id="ir-category" label="Investor category" required error={errors.category}>
                <select id="ir-category" name="category" className="ir-field" value={values.category} onChange={(e) => set('category', e.target.value as Values['category'])} onBlur={() => blur('category')} {...aria('category')} required>
                  <option value="" disabled>
                    Choose one
                  </option>
                  {INVESTOR_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id="ir-country" label="Country of residence" error={errors.country}>
                <select id="ir-country" name="country" autoComplete="country-name" className="ir-field" value={values.country} onChange={(e) => onCountry(e.target.value)} onBlur={() => blur('country')} {...aria('country')}>
                  <option value="">Choose a country</option>
                  {COUNTRIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </Field>

              <fieldset className="sm:col-span-2" aria-describedby={errors.interests ? 'ir-interests-error' : undefined}>
                <legend className="mb-2 text-[13px] font-semibold">
                  Area of interest <span className="ml-1 font-normal text-faint">(optional · choose any)</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_AREAS.map((a) => {
                    const on = values.interests.includes(a.value);
                    return (
                      <label
                        key={a.value}
                        className={`relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[14px] transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--accent)] ${on ? 'border-[#8c6452] bg-[#8c6452] text-white' : 'border-line hover:border-[color-mix(in_oklab,var(--accent)_50%,var(--line))]'}`}
                      >
                        <input id={`ir-interest-${a.value}`} type="checkbox" className="sr-only" checked={on} onChange={() => toggleInterest(a.value)} />
                        <span aria-hidden="true" className={`grid h-4 w-4 place-items-center rounded-full border transition-colors ${on ? 'border-white bg-white text-[#8c6452]' : 'border-current opacity-50'}`}>
                          {on && <Check size={11} strokeWidth={3} />}
                        </span>
                        {a.label}
                      </label>
                    );
                  })}
                </div>
                {errors.interests && (
                  <p id="ir-interests-error" className="pt-2 text-[13px] text-[#b68b78]">
                    {errors.interests}
                  </p>
                )}
              </fieldset>

              <Field id="ir-budget" label="Indicative investment budget" error={errors.budget} className="sm:col-span-2">
                <select id="ir-budget" name="budget" className="ir-field" value={values.budget} onChange={(e) => set('budget', e.target.value as Values['budget'])} onBlur={() => blur('budget')} {...aria('budget')}>
                  <option value="">Choose a range</option>
                  {BUDGETS.map((b) => (
                    <option key={b.value} value={b.value}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id="ir-message" label="Message / additional information" error={errors.message} hint={`${values.message.length.toLocaleString('en-IN')} / ${MESSAGE_MAX.toLocaleString('en-IN')}`} className="sm:col-span-2">
                <textarea id="ir-message" name="message" rows={4} maxLength={MESSAGE_MAX} placeholder="Tell us about your interest, preferred locations or a good time to call." className="ir-field resize-y" value={values.message} onChange={(e) => set('message', e.target.value)} onBlur={() => blur('message')} {...aria('message')} />
              </Field>

              {/* honeypot: hidden from people and assistive tech; bots fill it. Its label and name must not look like
                  a company, website, address or name field, or browser autofill fills it and a real visitor is refused. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="ir-hp">Leave this field empty</label>
                <input id="ir-hp" name="ir_hp_field" type="text" tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore="true" value={values.website} onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))} />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="ir-consent" className="flex cursor-pointer items-start gap-3 text-[14px] leading-relaxed">
                  <input
                    id="ir-consent"
                    type="checkbox"
                    checked={values.consent}
                    onChange={(e) => {
                      set('consent', e.target.checked);
                      setTouched((t) => ({ ...t, consent: true }));
                      setErrors((er) => ({ ...er, consent: validateField('consent', { consent: e.target.checked }) }));
                    }}
                    className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#8c6452]"
                    {...aria('consent')}
                    required
                  />
                  <span>
                    I agree to be contacted by i5 Groups by phone, email or WhatsApp about this enquiry. I understand this is an enquiry, not an offer of securities or guaranteed returns.
                    <span className="text-accent-text" aria-hidden="true">
                      {' '}
                      *
                    </span>
                  </span>
                </label>
                {errors.consent && (
                  <p id="ir-consent-error" className="flex items-center gap-1.5 pt-2 pl-8 text-[13px] text-[#b68b78]">
                    <AlertCircle size={14} aria-hidden="true" />
                    {errors.consent}
                  </p>
                )}
              </div>

              {TURNSTILE_SITE_KEY && (
                <div className="sm:col-span-2">
                  <Turnstile onToken={setToken} resetKey={tsReset} theme={theme} />
                </div>
              )}
            </div>

            {serverError && stage === null && (
              <p role="alert" className="mt-6 flex items-start gap-2 rounded-2xl bg-[#b68b78]/10 p-4 text-[14px] text-[#b68b78]">
                <AlertCircle size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                {serverError}
              </p>
            )}

            <div className="mt-8 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p id="ir-form-note" className="flex items-center gap-2 text-[12px] text-faint">
                <Lock size={13} aria-hidden="true" /> Sent securely to the i5 Investor Relations team.
              </p>
              <button
                id="ir-submit"
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className="group relative inline-flex min-h-14 items-center justify-center gap-3 overflow-hidden rounded-full bg-[#8c6452] px-8 py-4 text-[15px] font-semibold text-white shadow-[0_20px_44px_-18px_rgba(140,100,82,0.95)] transition-[background-color,transform] duration-300 hover:bg-[#6e5248] active:scale-[0.98] disabled:cursor-wait disabled:opacity-80"
              >
                <span aria-hidden="true" className="absolute inset-0 -translate-x-full bg-[linear-gradient(100deg,transparent,rgba(255,255,255,0.18),transparent)] transition-transform duration-1000 group-hover:translate-x-full" />
                {submitting ? <Loader2 size={18} className="animate-spin" aria-hidden="true" /> : <Handshake size={18} className="transition-transform duration-500 group-hover:-rotate-12" aria-hidden="true" />}
                <span className="relative">{submitting ? 'Sending…' : 'Connect with Investor Relations'}</span>
                {!submitting && <ArrowUpRight size={16} className="relative transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />}
              </button>
            </div>
          </form>
        </Reveal>
      </div>

      <AnimatePresence>
        {stage && (
          <HandshakeStage
            key="stage"
            status={stage}
            name={sentName.current}
            reference={reference}
            error={serverError}
            onClose={closeStage}
            onRetry={closeStage}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>{popup && duplicate && <AlreadySentPopup key="already-sent" name={values.fullName} reference={duplicate.reference} onClose={closePopup} />}</AnimatePresence>
    </section>
  );
}
