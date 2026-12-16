/**
 * Group-level facts. Every value comes from an official source (see docs/RESEARCH_REPORT.md).
 * Values marked `verified: false` conflict between official sources and are NOT rendered
 * until the company confirms one figure. Flip the flag (and fix the value) to show them.
 */

/**
 * Photo helpers. i5 Housing photos are copies kept in public/media/i5housing, so they keep showing
 * when i5housing.com has a problem; after adding a new one, run `npm run assets:fetch`.
 * i5 Builders photos load from i5builders.in.
 */
export const H = (path: string) => `/media/i5housing${path}`;
export const B = (path: string) => `https://i5builders.in${path}`;
/** Links that must always point at the official site (brochures, pages, share images). */
export const OFFICIAL = (path: string) => `https://www.i5housing.com${path}`;

export const SOURCES = {
  home: 'https://www.i5housing.com/',
  about: 'https://www.i5housing.com/about',
  md: 'https://www.i5housing.com/md-profile',
  completed: 'https://www.i5housing.com/completed-projects',
  testimonials: 'https://www.i5housing.com/testimonials',
  gallery: 'https://www.i5housing.com/gallery',
  contact: 'https://www.i5housing.com/contact',
  builders: 'https://i5builders.in/',
  youtube: 'https://www.youtube.com/@i5housingproperties',
} as const;

export const site = {
  /** Production URL used for canonical links, Open Graph and the sitemap. Change after deploying. */
  url: 'https://i5prasad.com',
  /** This is Rtn. P. Prasad's personal portfolio site. */
  name: 'Rtn. P. Prasad',
  role: 'Founder & Chairman, i5 Group of Companies',
  /** Official group name used on i5housing.com/md-profile and i5builders.in */
  officialGroupName: 'i5 Group of Companies',
  legalName: 'i5 Housing & Properties LLP',
  /** Official tagline: YouTube channel description and award-video descriptions. */
  tagline: 'Think High. Achieve High.',
  /** Official line from i5housing.com/about ("Building Dreams Since 2010"). */
  since: 'Building Dreams Since 2010',
  description:
    'The official portfolio of Rtn. P. Prasad, founder of the i5 Group of Companies: i5 Housing & Properties, i5 Builders and the flagship i5 Global City, with approved plots, villas, apartments, farmland and construction across Chennai and Tamil Nadu.',
  /** Official i5 logo, shown unchanged. */
  logo: H('/svg/logo.svg'),
  ogImage: OFFICIAL('/images/md.png'),
};

export const contact = {
  phones: [
    { label: '99621 67778', href: 'tel:+919962167778' },
  ],
  whatsapp: { label: '99621 67778', number: '919962167778' },
  email: 'prasad.i5housing@gmail.com',
  offices: [
    {
      name: 'Corporate Office',
      lines: ['First Floor, No. 10B, Ekambaram Industrial Estate Rd', 'Alapakkam, Karpaga Vinayagar Colony, Valasaravakkam', 'Chennai, Tamil Nadu 600116'],
      map: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d242.93322449149454!2d80.1678358!3d13.0400263!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5264217afd2b69%3A0xee569bed1b821934!2si5%20HOUSING%20AND%20PROPERTIES%20LLP!5e0!3m2!1sen!2sin!4v1772110611943!5m2!1sen!2sin',
      directions: 'https://www.google.com/maps/search/?api=1&query=13.0400263,80.1678358',
    },
    {
      name: 'Branch Office',
      lines: ['Siva Shanmugam St, West Tambaram', 'Tambaram, Chennai, Tamil Nadu 600045'],
      map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.7240720079044!2d80.1102399757551!3d12.925447815887104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525f6185d9439d%3A0xd0a6c40b6b21a07f!2si5%20Housing%20and%20Properties!5e0!3m2!1sen!2sin!4v1768817420187!5m2!1sen!2sin',
      directions: 'https://www.google.com/maps/search/?api=1&query=12.925447815887104,80.1102399757551',
    },
  ],
  source: SOURCES.contact,
};

export const waLink = (text?: string, number: string = contact.whatsapp.number) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/** Rtn. P. Prasad's own profiles, as supplied by him (share-tracking parameters removed). */
export const founderSocials = [
  { name: 'LinkedIn', handle: 'Prasad Jayam', href: 'https://www.linkedin.com/in/prasad-jayam-125a7a78' },
  { name: 'Instagram', handle: '@prasadjayamp', href: 'https://www.instagram.com/prasadjayamp' },
  { name: 'Facebook', handle: 'Prasad Jayam', href: 'https://www.facebook.com/share/1AP9yDdJsX/' },
  { name: 'YouTube', handle: '@prasadjayam', href: 'https://www.youtube.com/@prasadjayam' },
] as const;

/** Only accounts linked from the official websites. X / Twitter could not be verified, so it is absent. */
export const socials = [
  { name: 'Instagram', href: 'https://www.instagram.com/i5housingpropertytrend/' },
  { name: 'Facebook', href: 'https://www.facebook.com/i5housingandproperties' },
  { name: 'YouTube', href: 'https://www.youtube.com/@i5housingproperties' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/i5-housing-properties/' },
] as const;

export type Stat = { value: number; suffix: string; label: string; source: string; verified: boolean; note?: string };

export const stats: Stat[] = [
  { value: 10, suffix: 'M', label: 'sq. ft. area sold out', source: SOURCES.home, verified: true },
  // 85+ and 8,500+ confirmed by the client on 11 Dec 2026 (sources had listed 30+ / 80+ / 85+ and 3,000 / 6,000+ / 8,500+)
  { value: 85, suffix: '+', label: 'completed projects', source: SOURCES.md, verified: true },
  { value: 8500, suffix: '+', label: 'happy customers', source: SOURCES.about, verified: true },
  { value: 20, suffix: '+', label: 'ongoing projects', source: SOURCES.home, verified: true },
  { value: 100, suffix: '', label: 'plots sold in a single month', source: SOURCES.md, verified: true },
  { value: 1, suffix: 'M', label: 'sq. ft. area in pipeline', source: SOURCES.home, verified: true },
  // ── Conflicting figure: hidden until confirmed (see report C2) ──
  { value: 17, suffix: '+', label: 'years of experience', source: SOURCES.home, verified: false, note: '15 / 16+ / 17+ / 18+ across official sources' },
];

export const verifiedStats = stats.filter((s) => s.verified);

export const about = {
  intro:
    'Established in 2010 and formally incorporated in 2015, i5 Housing & Properties delivers DTCP and RERA-approved residential plots, villas, apartments and farmland across Chennai and Tamil Nadu.',
  journey:
    'The journey of i5 Housing & Properties began with Rtn. P. Prasad, who founded the company to provide quality housing solutions. Starting with low-cost plots on the outskirts of Chennai, the company expanded its portfolio to a diverse range of residential and investment properties across Tamil Nadu, guided by integrity, transparency and customer-centricity.',
  commitment:
    'Buying a home is a significant milestone. The team guides clients through every step of the property buying process, from legal vetting to loan syndication.',
  whyUs: [
    { title: 'Diverse portfolio', text: 'Plots, villas, apartments, farmland and commercial land.' },
    { title: 'Approved layouts', text: 'Projects carry DTCP / CMDA and RERA approvals, listed on each project page.' },
    { title: 'Guided buying', text: 'Support from site visit through documentation and registration, including for NRIs.' },
    { title: 'Customer trust', text: 'A track record with NRIs, professionals and first-time homebuyers.' },
  ],
  source: SOURCES.about,
};

/** Official wording from i5housing.com/md-profile. Rendered with attribution. */
export const statements = {
  vision:
    'To become one of the Top 10 Real Estate Brands in Tamil Nadu by 2035, and in India by 2045, driven by integrity, innovation, and customer focus.',
  mission:
    'To create long-term value through legally approved developments, fair pricing, client-first service, and ethical business practices across all our projects.',
  values: [
    { title: 'Customer satisfaction', text: 'Through transparency and support.' },
    { title: 'Ethical dealings', text: 'With complete documentation.' },
    { title: 'Professionalism', text: 'In every aspect of work.' },
    { title: 'Discipline', text: 'Across teams, timelines and transactions.' },
  ],
  source: SOURCES.md,
};

/** Draft group-level wording. NOT rendered: awaiting the company's approval (report §12). */
export const draftStatements = {
  status: 'awaiting-approval' as const,
  tagline: 'Building Dreams. Creating Landmarks. Delivering Trust.',
  vision: 'To be Tamil Nadu’s most trusted real estate and construction group, from the first plot to the finished home.',
  mission: 'Legally approved land, honest pricing and quality construction, delivered with complete transparency.',
};

export type Milestone = { year: string; title: string; text: string; source: string };

export const milestones: Milestone[] = [
  { year: '2010', title: 'The beginning', text: 'i5 Housing & Properties is established in Chennai, starting with low-cost plots on the city’s outskirts.', source: SOURCES.about },
  { year: '2015', title: 'Formally incorporated', text: 'The company is formally incorporated; today it is i5 Housing & Properties LLP.', source: SOURCES.about },
  { year: '2019', title: 'Emerging Icon', text: 'Recognised as an Emerging Icon by The Times of India.', source: SOURCES.md },
  { year: '2022', title: 'Trendsetters & Best Farm Land Promoter', text: 'Named among The Times of India Trendsetters, and Best Farm Land Promoter in Chennai at the News18 Tamil Nadu Property Awards 2022.', source: SOURCES.md },
  { year: '2024', title: 'Trendsetters again', text: 'A second Times of India Trendsetters recognition.', source: SOURCES.md },
  { year: '2026', title: 'Grand Corporate Office', text: 'A new corporate office opens in Valasaravakkam, marking 15 years of excellence.', source: 'https://www.youtube.com/watch?v=5t86I2XuOnk' },
  { year: '2026', title: 'Trailblazers Tamil Nadu', text: 'Rtn. P. Prasad is honoured at The Times of India Trailblazers Tamil Nadu 2026.', source: 'https://www.youtube.com/watch?v=s5_5r0_pkqo' },
  { year: '2026', title: 'Affordable Housing Project of 2026', text: 'Recognised at the Times Business Awards Chennai 2026.', source: 'https://www.youtube.com/watch?v=qDHtkjE_2ZY' },
];
