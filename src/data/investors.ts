/**
 * Investor Relations page content (/investors/).
 *
 * Rules this file follows, as with the rest of src/data:
 *  - No invented figures, awards, approvals, registrations or financials. Facts are reused from
 *    company.ts, divisions.ts and leadership.ts, which cite official sources.
 *  - Nothing promises returns or says an investment is open. Interest areas are enquiry categories.
 *  - Vision 2035 / 2045 are presented as ambitions, not forecasts.
 *  - Disclosure categories render only once they hold an approved document (see `disclosures`).
 */
import { B, H, SOURCES, about, contact, milestones, site, statements, verifiedStats } from './company';
import { md } from './leadership';

/** The name the group uses for this page. Legal entity: see `corporateInfo.legalName`. */
export const groupName = 'i5 Groups';

export const irSeo = {
  path: '/investors/',
  title: 'Investor Relations | i5 Groups – Real Estate Growth Opportunities',
  description: "Explore i5 Groups' corporate vision, real estate businesses, NRI enquiries, investor relations and strategic partnership opportunities.",
  image: '/media/trailblazers-2026.webp',
};

/** Sections in page order; the header lists the ones with a `nav` label. */
export const irSections = [
  { id: 'ir-top', nav: '' },
  { id: 'ir-overview', nav: 'Businesses' },
  { id: 'ir-why', nav: 'Why i5' },
  { id: 'ir-categories', nav: 'Investors' },
  { id: 'ir-nri', nav: 'NRI' },
  { id: 'ir-areas', nav: '' },
  { id: 'ir-chairman', nav: 'Leadership' },
  { id: 'ir-roadmap', nav: 'Vision' },
  { id: 'ir-enquiry', nav: '' },
  { id: 'ir-governance', nav: 'Governance' },
  { id: 'ir-contact', nav: 'Contact' },
] as const;

export const irHero = {
  eyebrow: `${groupName} · Investor Relations`,
  heading: 'Building India. _Creating Global Value._',
  subheading: 'Discover our journey, our developments and our vision for the next generation of real estate growth.',
  supporting:
    'At i5 Groups, we believe in building more than properties. We create opportunities, develop communities and work towards sustainable long-term business growth.',
  primary: 'Explore Investment Opportunities',
  secondary: 'Connect with Investor Relations',
  /**
   * Full-width background photo. The official photos available today are small or carry poster text,
   * so the hero draws an architectural elevation instead. When the company supplies a licensed,
   * high-resolution township photo (2400 px wide or more), put it in public/media/ and set it here.
   */
  image: null as null | { src: string; alt: string },
  /** Official facts shown along the bottom of the hero. */
  facts: [
    { label: 'Building since', value: '2010' },
    { label: 'Group companies', value: '8' },
    { label: 'Corporate office', value: 'Chennai' },
  ],
};

export type Vertical = {
  id: 'housing' | 'builders' | 'global-city' | 'probridge' | 'sasa-digitals' | 'sasa-party-hall' | 'jaidar' | 'icon-financial';
  name: string;
  tag: string;
  intro: string;
  activities: string[];
  strategic: string;
  /** The company's website; leave both out when it has none and its logo is shown without a link. */
  href?: string;
  hrefLabel?: string;
  image?: { src: string; alt: string };
  logo: string;
  /** Brand colour for the logo plaque; the i5 divisions take theirs from divisions.ts. */
  hue?: string;
};

export const verticals: Vertical[] = [
  {
    id: 'housing',
    name: 'i5 Housing & Properties',
    tag: 'Land development & sales',
    intro:
      'Plots, villas, apartments, farmland and commercial land across Chennai and Tamil Nadu, with DTCP / CMDA and RERA-approved layouts and guidance from site visit to registration.',
    activities: ['Residential plots', 'Villas & apartments', 'Farm lands', 'Commercial land', 'NRI guidance'],
    strategic: 'The group’s founding business since 2010 and its land-development platform across Chennai’s growth corridors.',
    href: 'https://www.i5housing.com/',
    hrefLabel: 'i5housing.com',
    image: { src: H('/images/plots/i5-aurowin/gallery5.webp'), alt: 'Palm-lined blacktop road at i5 Aurowin Enclave, ECR' },
    logo: '/media/logo-i5-housing.webp',
  },
  {
    id: 'builders',
    name: 'i5 Builders',
    tag: 'Construction',
    intro: 'A construction company and a strategic extension of i5 Housing & Properties, building homes, villas and commercial spaces with a 10-year structural guarantee.',
    activities: ['Residential construction', 'Commercial construction', 'Architecture & 2D / 3D planning', 'Interiors & renovation'],
    strategic: 'Takes the group from land to finished buildings, so plot owners can build with the group’s own construction arm.',
    href: 'https://i5builders.in/',
    hrefLabel: 'i5builders.in',
    image: { src: B('/assets/img/gallery6.jpg'), alt: 'A multi-storey i5 Builders project under construction' },
    logo: '/media/logo-i5-builders.webp',
  },
  {
    id: 'global-city',
    name: 'i5 Global City',
    tag: 'Flagship plotted development',
    intro:
      'A gated plotted community in Keelvalam Village, Maduranthakam Taluk, with plots from 444 to 5,180 sq. ft., avenue trees and a grand entrance arch, close to the GST Road (NH-32) corridor.',
    activities: ['Gated, fully fenced layout', '40, 33 and 30 ft blacktop roads', 'Plots from 444 to 5,180 sq. ft.', 'Phase 1 announced in 2026'],
    strategic: 'The group’s flagship development, on the GST Road corridor south of Chennai.',
    href: 'https://i5housing.com/plots-in-maduranthakam-chengalpattu/i5-global-city',
    hrefLabel: 'i5housing.com · Global City',
    image: { src: H('/images/plots/i5-global-city/gallery1.webp'), alt: 'The i5 Global City entrance arch, Maduranthakam' },
    logo: H('/images/plots/i5-global-city/logo.svg'),
  },
  {
    id: 'probridge',
    name: 'Probridge',
    tag: 'Property channel partner',
    intro: 'Authorised channel partner for buying, selling and renting property, without brokerage.',
    activities: ['Buying', 'Selling', 'Renting'],
    strategic: 'The group’s property channel partner.',
    href: 'https://www.probridge.co.in/test/',
    hrefLabel: 'probridge.co.in',
    logo: '/media/logo-probridge.webp',
    hue: '#c8901c',
  },
  {
    id: 'sasa-digitals',
    name: 'SASA Digitals',
    tag: 'Digital marketing',
    intro: 'Websites, branding, social media and paid campaigns that grow brands.',
    activities: ['Websites', 'Branding', 'Social media', 'Paid campaigns'],
    strategic: 'The group’s digital marketing company.',
    href: 'https://www.sasadigitals.com/',
    hrefLabel: 'sasadigitals.com',
    logo: '/media/logo-sasa-digitals.webp',
    hue: '#1a7cf0',
  },
  {
    id: 'sasa-party-hall',
    name: 'SASA Party Hall',
    tag: 'Event venue',
    intro: 'A luxury event venue and wedding hall for celebrations of every size.',
    activities: ['Weddings', 'Receptions', 'Celebrations'],
    strategic: 'The group’s event venue and wedding hall.',
    href: 'https://www.sasapartyhall.com/',
    hrefLabel: 'sasapartyhall.com',
    logo: '/media/logo-sasa-party-hall.webp',
    hue: '#d4246e',
  },
  {
    id: 'jaidar',
    name: 'Jaidar Real Estate',
    tag: 'Real estate, Dubai',
    intro: 'The group’s real estate company in Dubai, UAE.',
    activities: ['Real estate'],
    strategic: 'The group’s real estate company in Dubai.',
    href: 'https://www.jaidar.ae/binghatti',
    hrefLabel: 'jaidar.ae',
    logo: '/media/logo-jaidar.webp',
    hue: '#d9a514',
  },
  {
    id: 'icon-financial',
    name: 'Icon Financial Solutions',
    tag: 'Financial solutions',
    intro: 'Financial solutions made simple, secure and smart.',
    activities: ['Financial solutions'],
    strategic: 'The group’s financial solutions company.',
    logo: '/media/logo-icon-financial.webp',
    hue: '#1c8f2a',
  },
];

/** "Built on Trust. Driven by Vision." Each line restates an official fact; no new claims. */
export const strengths = [
  { icon: 'compass', title: 'Leadership and entrepreneurial vision', text: 'Founded and led by Rtn. P. Prasad, who grew the group from low-cost plots on Chennai’s outskirts into a multi-location real estate brand.' },
  { icon: 'building', title: 'Real estate industry experience', text: 'Building since 2010 and formally incorporated in 2015, with projects across Chennai and Tamil Nadu, from ECR and OMR to Oragadam and Maduranthakam.' },
  { icon: 'layers', title: 'Eight group companies', text: 'Land development, construction and a flagship plotted community, supported by a property channel partner, a digital marketing agency, an event venue, a Dubai real estate company and a financial solutions company.' },
  { icon: 'users', title: 'Customer-focused development', text: about.commitment },
  { icon: 'route', title: 'Strategic growth opportunities', text: 'Active along Chennai’s southern growth corridors, including the GST Road corridor that is home to i5 Global City.' },
  { icon: 'trending', title: 'Long-term business expansion', text: 'A published ambition to rank among Tamil Nadu’s leading real estate brands by 2035, and India’s by 2045.' },
  { icon: 'shield', title: 'Commitment to transparency', text: 'Approvals are stated on each official project page, and “ethical dealings with complete documentation” is one of the group’s published values.' },
] as const;

/** Only figures marked verified in company.ts, with their source. */
export const irStats = verifiedStats;
export const irStatsSource = SOURCES.home;

export const investorCards = [
  {
    category: 'indian' as const,
    icon: 'home',
    title: 'Indian Investors',
    text: 'Explore real estate opportunities and connect with our team to understand our business and property portfolio.',
    cta: 'Enquire as an Indian investor',
  },
  {
    category: 'nri' as const,
    icon: 'globe',
    title: 'NRI Investors',
    text: 'Stay connected with India’s real estate growth through dedicated assistance, property information and virtual consultations.',
    cta: 'Enquire as an NRI investor',
  },
  {
    category: 'strategic' as const,
    icon: 'handshake',
    title: 'Strategic Partners',
    text: 'Explore joint ventures, business partnerships and strategic collaborations with i5 Groups.',
    cta: 'Discuss a partnership',
  },
];

export const nri = {
  heading: 'India Is Growing. _Stay Connected_ to Its Opportunities.',
  intro: 'Wherever you live, our NRI relationship team can walk you through the group’s projects and the steps involved in buying property in India, at a time that suits your time zone.',
  /** Cities shown with their live local time next to Chennai's. */
  markets: [
    { country: 'USA', city: 'New York', tz: 'America/New_York' },
    { country: 'UAE', city: 'Dubai', tz: 'Asia/Dubai' },
    { country: 'Singapore', city: 'Singapore', tz: 'Asia/Singapore' },
    { country: 'United Kingdom', city: 'London', tz: 'Europe/London' },
    { country: 'Canada', city: 'Toronto', tz: 'America/Toronto' },
    { country: 'Australia', city: 'Sydney', tz: 'Australia/Sydney' },
  ],
  features: [
    { icon: 'message', title: 'NRI enquiry assistance', text: 'A single point of contact for your questions.' },
    { icon: 'video', title: 'Virtual property presentations', text: 'Walk through layouts and locations on a video call.' },
    { icon: 'calendar', title: 'Online consultation scheduling', text: 'Pick a slot that suits your time zone.' },
    { icon: 'file', title: 'Project information', text: 'Approvals, layouts and brochures from the official project pages.' },
    { icon: 'user', title: 'Relationship manager enquiries', text: 'Ask for a dedicated contact for your enquiry.' },
    { icon: 'folder', title: 'Documentation guidance', text: 'What to prepare, from KYC to registration.' },
    { icon: 'scale', title: 'Understanding the regulations', text: 'Help understanding which rules apply to you, alongside your own adviser.' },
  ],
  cta: 'Connect with Our NRI Relationship Team',
  guidelines: { label: 'NRI guidelines on i5housing.com', href: 'https://www.i5housing.com/nri' },
  /** Shown in full beside the NRI section. General information only, worded to avoid implying eligibility. */
  disclaimer: [
    'Property purchases by persons resident outside India are governed by the Foreign Exchange Management Act, 1999 (FEMA) and the rules and directions issued under it by the Government of India and the Reserve Bank of India (RBI).',
    'In general, Non-Resident Indians (NRIs) and Overseas Citizens of India (OCI cardholders) may acquire residential and commercial property in India, but may not acquire agricultural land, plantation property or farmhouses, except as specifically permitted (for example, by inheritance). Farm land offerings may therefore not be available to NRI or OCI buyers.',
    'Payment must generally come through normal banking channels, by inward remittance or from NRE, FCNR(B) or NRO accounts. Foreign nationals who are not OCI cardholders, and citizens of certain countries, face further restrictions or need prior approval.',
    'Eligibility depends on your residential status, citizenship and the type of property. This is general information that may change; it is not legal, tax or financial advice. Please consult a qualified professional and the current FEMA regulations and RBI directions. i5 Groups will confirm whether a specific property can be offered to you only after reviewing your eligibility.',
  ],
};

export const interestAreas = [
  { icon: 'home', title: 'Residential developments', text: 'Villa communities and apartments.' },
  { icon: 'map', title: 'Residential plots', text: 'Approved, gated plotted layouts.' },
  { icon: 'building', title: 'Commercial real estate', text: 'Commercial land and spaces.' },
  { icon: 'hardhat', title: 'Construction and development', text: 'Through i5 Builders.' },
  { icon: 'merge', title: 'Joint ventures', text: 'Land owners and developers.' },
  { icon: 'handshake', title: 'Strategic partnerships', text: 'Business and channel collaborations.' },
];

export const interestNote =
  'Nothing on this page is an offer of securities, deposits or units, and no return is promised or guaranteed. Any purchase or partnership is subject to a separate written agreement, due diligence and applicable law.';

export const chairman = {
  heading: 'Leadership That _Thinks Beyond Today._',
  name: md.name,
  /** Both titles are quoted from official sources (report conflict C1). */
  title: md.title,
  subtitle: md.subtitle,
  photo: { src: md.standing, alt: 'Rtn. P. Prasad, Founder & Chairman of the i5 Group of Companies', width: 871, height: 1655 },
  quote:
    'With a vision to create meaningful opportunities through real estate, Rtn. P. Prasad continues to focus on business growth, innovation, customer trust and the development of a lasting corporate legacy.',
  tabs: [
    {
      id: 'philosophy',
      label: 'Philosophy',
      title: site.tagline,
      body: ['The group’s motto, and the standard it sets for its teams. Its published values put it into practice:'],
      list: statements.values.map((v) => `${v.title}: ${v.text.replace(/\.$/, '').toLowerCase()}`),
    },
    { id: 'journey', label: 'Journey', title: 'From first plots to a group of companies', body: md.bio, list: [] as string[] },
    { id: 'milestones', label: 'Milestones', title: 'Corporate milestones', body: [] as string[], list: md.milestones },
    {
      id: 'vision',
      label: 'Vision',
      title: 'Vision for i5 Groups',
      body: [statements.vision, statements.mission],
      list: [] as string[],
    },
    {
      id: 'expansion',
      label: 'Expansion',
      title: 'Where the group is heading',
      body: ['Growth is planned around the group’s real estate businesses, with the flagship i5 Global City on the GST Road corridor. Plans can change and are not commitments.'],
      list: ['i5 Global City Phase 1 at Maduranthakam – Thimmapuram, announced in 2026', 'A new corporate office in Valasaravakkam, opened in 2026', 'Construction services through i5 Builders alongside land development'],
    },
  ],
  cta: 'Explore Chairman’s Portfolio',
  source: SOURCES.md,
};

export const roadmap = {
  heading: 'Thinking _Beyond Boundaries._',
  past: milestones.filter((m) => ['2010', '2015'].includes(m.year) || m.title === 'Grand Corporate Office').map((m) => ({ year: m.year, title: m.title, text: m.text })),
  visions: [
    { year: '2035', label: 'Vision 2035', text: 'To become one of the leading real estate enterprises in Tamil Nadu.' },
    { year: '2045', label: 'Vision 2045', text: 'To establish i5 Groups as a recognised real estate enterprise across India.' },
  ],
  note: 'Vision 2035 and Vision 2045 describe long-term corporate ambitions. They are not forecasts, projections or guarantees of business performance.',
};

export const corporateInfo = {
  legalName: site.legalName,
  established: '2010',
  incorporated: '2015',
  office: contact.offices[0],
};

/**
 * Governance cards. `status: 'published'` cards link to a live source;
 * `pending` cards say plainly that the material is not yet published.
 */
export const governance = [
  { id: 'corporate', title: 'Corporate information', status: 'published' as const, text: `${site.legalName}. Established in 2010, formally incorporated in 2015. Corporate office in Valasaravakkam, Chennai.`, link: { label: 'About the company', href: SOURCES.about } },
  { id: 'profile', title: 'Company profile', status: 'published' as const, text: about.intro, link: { label: 'i5housing.com/about', href: SOURCES.about } },
  { id: 'leadership', title: 'Leadership', status: 'published' as const, text: `${md.name}, ${md.title}. i5 Builders is led by its Managing Director, Mr. Hari Babu.`, link: { label: 'Leadership profile', href: SOURCES.md } },
  { id: 'structure', title: 'Business structure', status: 'published' as const, text: 'Eight group companies. Real estate: i5 Housing & Properties (land development and sales), i5 Builders (construction) and i5 Global City (flagship plotted development). Sister companies: Probridge (property channel partner), SASA Digitals (digital marketing), SASA Party Hall (event venue), Jaidar Real Estate (real estate in Dubai, UAE) and Icon Financial Solutions (financial solutions).', link: null },
  { id: 'compliance', title: 'Compliance information', status: 'pending' as const, text: 'Project approvals (DTCP / CMDA and RERA) are stated on each project’s official page. A consolidated list with registration numbers will be added here once verified.', link: null },
  { id: 'policies', title: 'Policies', status: 'pending' as const, text: 'Corporate policies will be published here once approved. Enquiries sent through this page are used only to respond to you.', link: null },
  { id: 'financials', title: 'Financial information', status: 'pending' as const, text: 'Financial information will be published here only when it has been officially approved for publication.', link: null },
];

export type DisclosureDoc = { title: string; date: string; href: string; size?: string };
/**
 * Future-ready disclosure library. A category appears on the page only when it holds at least one
 * approved document, so nothing empty or misleading is shown. Add documents to /public/disclosures/
 * and list them here. This structure does not imply the group is listed or preparing an offering.
 */
export const disclosures: { id: string; title: string; docs: DisclosureDoc[] }[] = [
  { id: 'annual-reports', title: 'Annual Reports', docs: [] },
  { id: 'financial-statements', title: 'Financial Statements', docs: [] },
  { id: 'shareholding', title: 'Shareholding Information', docs: [] },
  { id: 'governance-reports', title: 'Corporate Governance Reports', docs: [] },
  { id: 'board', title: 'Board of Directors', docs: [] },
  { id: 'presentations', title: 'Investor Presentations', docs: [] },
  { id: 'press', title: 'Press Releases', docs: [] },
  { id: 'exchange', title: 'Stock Exchange Announcements', docs: [] },
  { id: 'regulatory', title: 'Regulatory Disclosures', docs: [] },
];

export const faqs = [
  {
    q: 'Is this page an offer to invest in i5 Groups?',
    a: 'No. This page introduces i5 Groups and invites enquiries. It is not an offer or solicitation to buy securities, deposits or any financial product, and no return is promised or guaranteed. Any property purchase or business arrangement is made only through a separate written agreement after due diligence.',
  },
  {
    q: 'What happens after I send an enquiry?',
    a: 'Your enquiry goes to the Investor Relations team, who will contact you by phone, email or WhatsApp to understand your interests. You will see a reference number when it has been received. You can also call or email the team directly.',
  },
  {
    q: 'Can NRIs buy property through i5?',
    a: 'Many NRIs and OCI cardholders can buy residential and commercial property in India under FEMA, but agricultural land, farmhouses and plantation property are generally excluded. Eligibility depends on your status and the property, so please read the note in the NRI section and take independent advice.',
  },
  {
    q: 'Can I meet the team virtually?',
    a: 'Yes. Mention it in your enquiry and the team will arrange a video or phone consultation at a time that suits your time zone.',
  },
  {
    q: 'How is my information used?',
    a: 'Only to respond to your enquiry. The form sends your details over an encrypted connection to the team; they are not saved in your browser.',
  },
  {
    q: 'Where are financial statements and other disclosures?',
    a: 'Financial information and other corporate disclosures will be published on this page once they are officially approved for publication.',
  },
];

export const irContact = {
  heading: 'Let’s Discuss _Opportunities._',
  /** The contact email shown across the site (company.ts). */
  email: contact.email,
  phone: contact.phones[0],
  whatsapp: contact.whatsapp,
  whatsappText: 'Hello, I would like to speak with the i5 Groups Investor Relations team.',
  office: contact.offices[0],
};

export const legalFooter =
  'The information on this page is provided for general information about i5 Groups (the i5 Group of Companies, including i5 Housing & Properties LLP and i5 Builders). It is not an offer, invitation or solicitation to subscribe to or purchase securities, deposits or any financial product, and does not constitute investment, legal or tax advice. Statements about vision, plans and ambitions are forward-looking, involve uncertainty and are not guarantees of future performance. Project details, approvals and availability are as stated on the official project pages and may change.';
