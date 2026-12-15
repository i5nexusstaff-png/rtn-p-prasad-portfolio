import { divisions } from './divisions';

/** One logo tile in "The Group": every company under the i5 Group, linking to its own website where it has one. */
export type Venture = {
  id: string;
  name: string;
  /** One line for the logo tile. */
  oneLine: string;
  /** Where the logo tile leads. Leave out for a company without a website: its tile is then not a link. */
  website?: { href: string; label: string };
  /** Brand colour used on the tile. */
  hue: string;
  logo: string;
};

/** Sister companies outside the i5 real-estate divisions. Descriptions follow each company's own website or logo. */
const sisterCompanies: Venture[] = [
  {
    id: 'probridge',
    name: 'Probridge',
    oneLine: 'Authorised channel partner for buying, selling and renting property, without brokerage.',
    website: { href: 'https://www.probridge.co.in/test/', label: 'probridge.co.in' },
    hue: '#c8901c',
    logo: '/media/logo-probridge.webp',
  },
  {
    id: 'sasa-digitals',
    name: 'SASA Digitals',
    oneLine: 'Websites, branding, social media and paid campaigns that grow brands.',
    website: { href: 'https://www.sasadigitals.com/', label: 'sasadigitals.com' },
    hue: '#1a7cf0',
    logo: '/media/logo-sasa-digitals.webp',
  },
  {
    id: 'sasa-party-hall',
    name: 'SASA Party Hall',
    oneLine: 'A luxury event venue and wedding hall for celebrations of every size.',
    website: { href: 'https://www.sasapartyhall.com/', label: 'sasapartyhall.com' },
    hue: '#d4246e',
    logo: '/media/logo-sasa-party-hall.webp',
  },
  {
    id: 'jaidar',
    name: 'Jaidar Real Estate',
    oneLine: 'The group’s real estate company in Dubai, UAE.',
    website: { href: 'https://www.jaidar.ae/binghatti', label: 'jaidar.ae' },
    hue: '#d9a514',
    logo: '/media/logo-jaidar.webp',
  },
  {
    id: 'icon-financial',
    name: 'Icon Financial Solutions',
    oneLine: 'Financial solutions made simple, secure and smart.',
    hue: '#1c8f2a',
    logo: '/media/logo-icon-financial.webp',
  },
];

export const ventures: Venture[] = [
  ...divisions.map(({ id, name, oneLine, website, hue, logo }) => ({ id, name, oneLine, website, hue, logo })),
  ...sisterCompanies,
];
