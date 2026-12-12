<?php
/**
 * POST /api/investor-enquiry on Hostinger (PHP), the counterpart of server/investorEnquiry.ts.
 * .htaccess routes /api/investor-enquiry here; scripts/postbuild.mjs copies this file into dist/api/.
 *
 * Same rules and answers as the TypeScript handler:
 *   · spam checks: hidden honeypot field, a minimum time to fill the form, optional Turnstile
 *   · field validation from dist/api/enquiry-options.json, written at build time from src/lib/investor/enquiry.ts
 *   · delivery by Resend email and/or a webhook; success only if at least one channel accepted it
 *   · one enquiry per email address: Resend's idempotency key refuses a second send within 24 hours
 *
 * Secrets never live in the repository. Put them in i5-enquiry-config.php OUTSIDE public_html, i.e.
 * /home/<user>/domains/<domain>/i5-enquiry-config.php (see hostinger/i5-enquiry-config.example.php),
 * or set them as environment variables.
 */

declare(strict_types=1);

const MAX_BODY = 16384;

/** Thrown by a channel that has already delivered an enquiry from this email address. */
final class DuplicateEnquiry extends Exception
{
}

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function fail(int $status, string $code, string $message, array $extra = []): void
{
    respond($status, array_merge(['ok' => false, 'code' => $code, 'message' => $message], $extra));
}

/** Settings from the private config file, falling back to environment variables. */
function settings(): array
{
    $keys = ['RESEND_API_KEY', 'IR_NOTIFY_TO', 'IR_NOTIFY_FROM', 'IR_WEBHOOK_URL', 'IR_WEBHOOK_SECRET', 'TURNSTILE_SECRET_KEY', 'IR_ALLOWED_ORIGINS'];
    $file = [];
    foreach ([dirname(__DIR__, 2) . '/i5-enquiry-config.php', dirname(__DIR__, 3) . '/i5-enquiry-config.php'] as $path) {
        if (is_file($path)) {
            $loaded = require $path;
            if (is_array($loaded)) {
                $file = $loaded;
                break;
            }
        }
    }
    $out = [];
    foreach ($keys as $k) {
        $v = $file[$k] ?? getenv($k);
        $out[$k] = is_string($v) ? trim($v) : '';
    }
    return $out;
}

// ── request checks ──

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    fail(405, 'bad_request', 'Use POST to send an enquiry.');
}

$env = settings();

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
    $own = ($https ? 'https' : 'http') . '://' . ($_SERVER['HTTP_HOST'] ?? '');
    $allowed = array_filter(array_map('trim', explode(',', $env['IR_ALLOWED_ORIGINS'])));
    $allowed[] = $own;
    // the www and bare forms of the site's own domain are the same site
    $host = preg_replace('/^www\./', '', $_SERVER['HTTP_HOST'] ?? '');
    $allowed[] = 'https://' . $host;
    $allowed[] = 'https://www.' . $host;
    if (!in_array($origin, $allowed, true)) {
        fail(403, 'bad_request', 'This form can only be sent from the i5 website.');
    }
}

if (strpos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') === false) {
    fail(415, 'bad_request', 'The enquiry must be sent as JSON.');
}

$raw = file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
if ($raw === false) {
    fail(400, 'bad_request', 'The enquiry could not be read. Please try again.');
}
if (strlen($raw) > MAX_BODY) {
    fail(413, 'bad_request', 'The enquiry is too large. Please shorten your message.');
}
$body = json_decode($raw, true);
if (!is_array($body)) {
    fail(400, 'bad_request', 'The enquiry could not be read. Please try again.');
}

$optionsPath = __DIR__ . '/enquiry-options.json';
$opts = is_file($optionsPath) ? json_decode((string) file_get_contents($optionsPath), true) : null;
if (!is_array($opts)) {
    error_log('[investor-enquiry] enquiry-options.json is missing or unreadable');
    fail(503, 'not_configured', 'Online enquiries are not switched on yet. Please call or email our team directly.');
}

// spam checks: hidden honeypot field and a minimum time to fill the form
if (is_string($body['website'] ?? null) && trim($body['website']) !== '') {
    fail(400, 'spam', 'Your enquiry could not be verified. Please try again, or contact us by phone or email.');
}
$elapsed = $body['elapsedMs'] ?? null;
if (!is_numeric($elapsed) || !is_finite((float) $elapsed) || (float) $elapsed < (float) $opts['minFillMs']) {
    fail(400, 'spam', 'That was quicker than we expected. Please review your details and send again.');
}

$ip = $_SERVER['REMOTE_ADDR'] ?? null;
if ($env['TURNSTILE_SECRET_KEY'] !== '') {
    $token = is_string($body['turnstileToken'] ?? null) ? $body['turnstileToken'] : '';
    if (!verify_turnstile($env['TURNSTILE_SECRET_KEY'], $token, $ip)) {
        fail(400, 'verification', 'The security check did not pass. Please complete it again and resend.');
    }
}

// ── validation (mirrors validateField / parseEnquiry in src/lib/investor/enquiry.ts) ──

function str_field($v, int $max = 500): string
{
    return is_string($v) ? mb_substr(trim($v), 0, $max) : '';
}

function digits_only(string $v): string
{
    return (string) preg_replace('/[\s\-().]/u', '', $v);
}

function find_by(array $list, string $key, $value): ?array
{
    foreach ($list as $item) {
        if (($item[$key] ?? null) === $value) {
            return $item;
        }
    }
    return null;
}

function validate_all(array $in, array $o): array
{
    $e = [];

    $name = str_field($in['fullName'] ?? null, 200);
    if ($name === '' || mb_strlen($name) < 2) {
        $e['fullName'] = 'Please enter your full name.';
    } elseif (mb_strlen($name) > 80) {
        $e['fullName'] = 'Please keep your name under 80 characters.';
    } elseif (!preg_match("/^[\\p{L}\\p{M}][\\p{L}\\p{M} .'\u{2019}-]*$/u", $name)) {
        $e['fullName'] = 'Please use letters, spaces, dots, apostrophes or hyphens only.';
    }

    $email = str_field($in['email'] ?? null, 300);
    if ($email === '') {
        $e['email'] = 'Please enter your email address.';
    } elseif (strlen($email) > 254 || !preg_match('/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/u', $email) || strpos($email, '..') !== false) {
        $e['email'] = 'Please enter a valid email address, like name@example.com.';
    }

    $codeValue = is_string($in['countryCode'] ?? null) ? $in['countryCode'] : '';
    $code = find_by($o['dialCodes'], 'code', $codeValue);
    if (!$code) {
        $e['countryCode'] = 'Please choose a country code.';
    }

    $phoneRaw = str_field($in['phone'] ?? null, 40);
    if ($phoneRaw === '') {
        $e['phone'] = 'Please enter your contact number.';
    } else {
        $d = digits_only($phoneRaw);
        $min = $code['min'] ?? 6;
        $max = $code['max'] ?? 14;
        if (!preg_match('/^\d+$/', $d)) {
            $e['phone'] = 'Please use digits only for the contact number.';
        } elseif (($code['code'] ?? '') === '+91' && !preg_match('/^[6-9]\d{9}$/', $d)) {
            $e['phone'] = 'Indian mobile numbers have 10 digits and start with 6, 7, 8 or 9.';
        } elseif (strlen($d) < $min || strlen($d) > $max) {
            $e['phone'] = $min === $max
                ? 'Numbers for ' . ($code['label'] ?? 'this code') . " have {$min} digits (without the country code)."
                : "Please enter {$min} to {$max} digits, without the country code.";
        } elseif (strlen($codeValue) - 1 + strlen($d) > 15) {
            $e['phone'] = 'This number is too long for an international number.';
        }
    }

    if (!find_by($o['categories'], 'value', $in['category'] ?? null)) {
        $e['category'] = 'Please choose the category that describes you.';
    }

    $country = str_field($in['country'] ?? null, 80);
    if ($country !== '' && !find_by($o['countries'], 'name', $country)) {
        $e['country'] = 'Please choose a country from the list.';
    }

    $interests = is_array($in['interests'] ?? null) ? $in['interests'] : [];
    $bad = count($interests) > count($o['interests']);
    foreach ($interests as $i) {
        if (!find_by($o['interests'], 'value', $i)) {
            $bad = true;
        }
    }
    if ($bad) {
        $e['interests'] = 'Please choose from the listed areas.';
    }

    $budget = $in['budget'] ?? '';
    if ($budget !== '' && $budget !== null && !find_by($o['budgets'], 'value', $budget)) {
        $e['budget'] = 'Please choose a budget range from the list.';
    }

    $message = is_string($in['message'] ?? null) ? $in['message'] : '';
    if (mb_strlen($message) > (int) $o['messageMax']) {
        $e['message'] = 'Please keep your message under ' . number_format((int) $o['messageMax']) . ' characters.';
    }

    if (($in['consent'] ?? null) !== true) {
        $e['consent'] = 'Please confirm you agree to be contacted about your enquiry.';
    }

    return $e;
}

$errors = validate_all($body, $opts);
if ($errors) {
    fail(422, 'invalid', 'Some details need another look.', ['fieldErrors' => $errors]);
}

$category = find_by($opts['categories'], 'value', $body['category']);
$interests = [];
foreach ($opts['interests'] as $a) {
    if (in_array($a['value'], $body['interests'] ?? [], true)) {
        $interests[] = ['value' => $a['value'], 'label' => $a['label']];
    }
}
$budgetItem = ($body['budget'] ?? '') !== '' ? find_by($opts['budgets'], 'value', $body['budget']) : null;
$enquiry = [
    'fullName' => (string) preg_replace('/\s+/u', ' ', str_field($body['fullName'], 80)),
    'email' => mb_strtolower(str_field($body['email'], 254)),
    'phone' => $body['countryCode'] . ' ' . digits_only(str_field($body['phone'], 40)),
    'category' => $category['value'],
    'categoryLabel' => $category['label'],
    'country' => str_field($body['country'] ?? null, 80),
    'interests' => $interests,
    'budget' => $budgetItem ? ['value' => $budgetItem['value'], 'label' => $budgetItem['label']] : null,
    // strip control characters other than line breaks and tabs from the free-text message
    'message' => trim((string) preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', (string) ($body['message'] ?? ''))),
    'consent' => true,
];

// ── delivery ──

$deliveries = [];
if ($env['RESEND_API_KEY'] !== '' && $env['IR_NOTIFY_TO'] !== '') {
    $deliveries[] = 'email';
}
if ($env['IR_WEBHOOK_URL'] !== '') {
    $deliveries[] = 'webhook';
}
if (!$deliveries) {
    fail(503, 'not_configured', 'Online enquiries are not switched on yet. Please call or email our team directly.');
}

$reference = 'IR-' . gmdate('ymd') . '-' . strtoupper(bin2hex(random_bytes(3)));
$meta = ['receivedAt' => gmdate('Y-m-d\TH:i:s.v\Z'), 'country' => $_SERVER['HTTP_CF_IPCOUNTRY'] ?? null, 'userAgent' => $_SERVER['HTTP_USER_AGENT'] ?? null];

$delivered = false;
$duplicate = false;
foreach ($deliveries as $channel) {
    try {
        if ($channel === 'email') {
            send_email($env, $enquiry, $reference, $meta);
        } else {
            send_webhook($env, $enquiry, $reference, $meta);
        }
        $delivered = true;
    } catch (DuplicateEnquiry $ex) {
        $duplicate = true;
    } catch (Throwable $ex) {
        error_log("[investor-enquiry] {$channel} delivery failed: " . $ex->getMessage());
    }
}

if (!$delivered && $duplicate) {
    fail(409, 'duplicate', 'We have already received an enquiry from this email address. Our Investor Relations team will be in touch with you soon.');
}
if (!$delivered) {
    fail(502, 'delivery_failed', 'We could not deliver your enquiry just now. Please try again in a moment, or call or email our team.');
}
respond(200, ['ok' => true, 'reference' => $reference]);

// ── helpers ──

/** POSTs and returns [status, body]. Throws when the request itself fails. */
function http_post(string $url, array $headers, string $payload): array
{
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => $payload,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 15,
        CURLOPT_CONNECTTIMEOUT => 8,
    ]);
    $res = curl_exec($ch);
    if ($res === false) {
        $err = curl_error($ch);
        curl_close($ch);
        throw new RuntimeException("request failed: {$err}");
    }
    $status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    curl_close($ch);
    return [$status, (string) $res];
}

function verify_turnstile(string $secret, string $token, ?string $ip): bool
{
    if ($token === '') {
        return false;
    }
    $fields = ['secret' => $secret, 'response' => $token];
    if ($ip) {
        $fields['remoteip'] = $ip;
    }
    try {
        [, $res] = http_post('https://challenges.cloudflare.com/turnstile/v0/siteverify', ['Content-Type: application/x-www-form-urlencoded'], http_build_query($fields));
        $data = json_decode($res, true);
        return is_array($data) && ($data['success'] ?? false) === true;
    } catch (Throwable $ex) {
        return false;
    }
}

function e_html(string $s): string
{
    return htmlspecialchars($s, ENT_QUOTES | ENT_HTML5, 'UTF-8');
}

/** "11 Dec 2026, 4:05 pm IST": the time the team reads, not a UTC timestamp. */
function ist_time(string $iso): string
{
    try {
        $d = new DateTime($iso);
        $d->setTimezone(new DateTimeZone('Asia/Kolkata'));
        return $d->format('j M Y, g:i a') . ' IST';
    } catch (Throwable $ex) {
        return $iso;
    }
}

/** The enquiry grouped the way the team works through it: who, what they want, what they said. */
function sections(array $e, string $reference, array $meta): array
{
    $tel = preg_replace('/\s+/', '', $e['phone']);
    $submission = [['Reference', $reference], ['Received', ist_time($meta['receivedAt'])], ['Consent to be contacted', 'Yes']];
    if (!empty($meta['country'])) {
        $submission[] = ['Sent from (country code)', $meta['country']];
    }
    return [
        ['title' => 'Investor details', 'rows' => [
            ['Full name', $e['fullName']],
            ['Email', $e['email'], 'mailto:' . $e['email']],
            ['Phone', $e['phone'], 'tel:' . $tel],
            ['Country of residence', $e['country'] !== '' ? $e['country'] : 'Not given'],
        ]],
        ['title' => 'Investment interest', 'rows' => [
            ['Investor category', $e['categoryLabel']],
            ['Areas of interest', $e['interests'] ? implode(', ', array_column($e['interests'], 'label')) : 'Not given'],
            ['Indicative budget', $e['budget']['label'] ?? 'Not given'],
        ]],
        ['title' => 'Message', 'rows' => [['Message', $e['message'] !== '' ? $e['message'] : 'No message was written.']]],
        ['title' => 'Submission', 'rows' => $submission],
    ];
}

/** The notification email: subject, a structured HTML layout and a plain-text copy (same as buildEnquiryEmail). */
function build_email(array $e, string $reference, array $meta): array
{
    $list = sections($e, $reference, $meta);
    $tel = preg_replace('/\s+/', '', $e['phone']);
    $wa = 'https://wa.me/' . ltrim($tel, '+');
    $cell = 'padding:10px 16px;border-top:1px solid #efe6dc;font:14px/1.5 Arial,Helvetica,sans-serif;color:#2b211d;vertical-align:top';
    $blocks = '';
    foreach ($list as $sec) {
        if ($sec['title'] === 'Message') {
            $blocks .= '<tr><td style="padding:22px 24px 0"><div style="font:700 11px Arial,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#9c7260;margin-bottom:8px">Message</div><div style="background:#fbf8f4;border-left:3px solid #c9a08c;border-radius:6px;padding:14px 16px;font:14px/1.6 Arial,Helvetica,sans-serif;color:#2b211d;white-space:pre-wrap">' . e_html($sec['rows'][0][1]) . "</div></td></tr>\n";
            continue;
        }
        $rows = '';
        foreach ($sec['rows'] as $r) {
            $value = isset($r[2]) ? '<a href="' . e_html($r[2]) . '" style="color:#8c6452;text-decoration:none;font-weight:600">' . e_html($r[1]) . '</a>' : e_html($r[1]);
            $rows .= '<tr><td width="38%" style="' . $cell . ';color:#7a6a62;font-weight:600">' . e_html($r[0]) . '</td><td style="' . $cell . '">' . $value . '</td></tr>';
        }
        $blocks .= '<tr><td style="padding:22px 24px 0"><div style="font:700 11px Arial,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#9c7260;margin-bottom:8px">' . e_html($sec['title']) . '</div><table width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #efe6dc;border-radius:8px">' . $rows . "</table></td></tr>\n";
    }
    $button = function (string $href, string $label, string $bg): string {
        return '<a href="' . e_html($href) . '" style="display:inline-block;margin:0 8px 8px 0;padding:10px 18px;border-radius:999px;background:' . $bg . ';color:#ffffff;font:600 13px Arial,sans-serif;text-decoration:none">' . e_html($label) . '</a>';
    };
    $mailto = 'mailto:' . $e['email'] . '?subject=' . rawurlencode("Your i5 Groups enquiry ({$reference})");

    $html = '<!DOCTYPE html><html><body style="margin:0;padding:0;background:#f5efe8">
<table width="100%" cellspacing="0" cellpadding="0" style="background:#f5efe8;padding:24px 12px"><tr><td align="center">
<table width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #ecdfd7">
<tr><td style="background:#51413b;padding:22px 24px">
<div style="font:700 11px Arial,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#e6c7b5">i5 Groups · Investor Relations</div>
<div style="font:700 22px Arial,sans-serif;color:#ffffff;margin-top:6px">New investor enquiry</div>
<div style="font:13px Arial,sans-serif;color:#e6d8cf;margin-top:6px">' . e_html($e['fullName']) . ' · ' . e_html($e['categoryLabel']) . ' · ' . e_html(ist_time($meta['receivedAt'])) . '</div>
</td></tr>
<tr><td style="padding:18px 24px 0">' . $button($mailto, 'Reply by email', '#8c6452') . $button('tel:' . $tel, 'Call', '#51413b') . $button($wa, 'WhatsApp', '#25d366') . '</td></tr>
' . $blocks . '<tr><td style="padding:22px 24px 24px;font:12px/1.5 Arial,sans-serif;color:#9a8b83">Sent from the Investor Relations form on the i5 Groups website. Replying to this email answers the investor directly.</td></tr>
</table></td></tr></table></body></html>';

    $text = ['NEW INVESTOR ENQUIRY', ''];
    foreach ($list as $sec) {
        $text[] = '== ' . strtoupper($sec['title']) . ' ==';
        foreach ($sec['rows'] as $r) {
            $text[] = $sec['title'] === 'Message' ? $r[1] : "{$r[0]}: {$r[1]}";
        }
        $text[] = '';
    }
    $text[] = 'Reply to this email to answer the investor directly.';

    return ['subject' => "New investor enquiry: {$e['fullName']} · {$e['categoryLabel']} ({$reference})", 'html' => $html, 'text' => implode("\n", $text)];
}

function send_email(array $env, array $e, string $reference, array $meta): void
{
    $mail = build_email($e, $reference, $meta);
    $to = array_values(array_filter(array_map('trim', explode(',', $env['IR_NOTIFY_TO']))));
    $payload = json_encode([
        'from' => $env['IR_NOTIFY_FROM'] !== '' ? $env['IR_NOTIFY_FROM'] : 'i5 Investor Relations <onboarding@resend.dev>',
        'to' => $to,
        'reply_to' => $e['email'],
        'subject' => $mail['subject'],
        'html' => $mail['html'],
        'text' => $mail['text'],
    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    // a stable key per email address, so the same address cannot trigger a second email
    $key = 'investor-enquiry/' . hash('sha256', strtolower(trim($e['email'])));
    [$status] = http_post('https://api.resend.com/emails', ['Authorization: Bearer ' . $env['RESEND_API_KEY'], 'Content-Type: application/json', 'Idempotency-Key: ' . $key], $payload);
    // 409: this address already sent an enquiry within Resend's 24-hour idempotency window
    if ($status === 409) {
        throw new DuplicateEnquiry('already sent');
    }
    if ($status < 200 || $status >= 300) {
        throw new RuntimeException("Resend answered {$status}");
    }
}

function send_webhook(array $env, array $e, string $reference, array $meta): void
{
    $headers = ['Content-Type: application/json'];
    if ($env['IR_WEBHOOK_SECRET'] !== '') {
        $headers[] = 'X-Webhook-Secret: ' . $env['IR_WEBHOOK_SECRET'];
    }
    $payload = json_encode(array_merge(['type' => 'investor_enquiry', 'reference' => $reference], $meta, ['enquiry' => $e]), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    [$status] = http_post($env['IR_WEBHOOK_URL'], $headers, $payload);
    if ($status < 200 || $status >= 300) {
        throw new RuntimeException("Webhook answered {$status}");
    }
}
