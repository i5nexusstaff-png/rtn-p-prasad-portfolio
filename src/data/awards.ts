import { H, SOURCES } from './company';

export type Award = {
  id: string;
  title: string;
  organisation: string;
  year: string;
  recipient: string;
  text: string;
  photos: { src: string; alt: string }[];
  video?: string;
  source: string;
  featured?: boolean;
};

/** Photos supplied for this portfolio, served from public/media. */
export const local = (name: string) => `/media/${name}.webp`;

const range = (prefix: string, items: (number | string)[]) => items.map((n) => H(`/images/${prefix}${n}.jpg`));

export const awards: Award[] = [
  {
    id: 'trailblazers-2026',
    title: 'Trailblazers Tamil Nadu',
    organisation: 'The Times of India',
    year: '2026',
    recipient: 'Rtn. P. Prasad',
    text: 'Rtn. P. Prasad was honoured at Trailblazers Tamil Nadu 2026, presented by the Hon’ble Health Minister Dr. K. G. Arunraj, for visionary leadership and contributions to the real estate industry.',
    photos: [
      { src: local('award-trailblazers-2026-trophy'), alt: 'Trailblazers Tamil Nadu 2026 crystal trophy for Rtn. P. Prasad, Founder & Managing Director, i5 Housing & Properties LLP' },
      { src: local('award-trailblazers-2026-certificate'), alt: 'The Times of India Trailblazers Tamil Nadu certificate recognising Rtn. P. Prasad, 25 June 2026, Chennai' },
      { src: local('trailblazers-2026'), alt: 'Rtn. P. Prasad receiving the Trailblazers Tamil Nadu 2026 honour in Chennai' },
      { src: local('trailblazers-2026-honour'), alt: 'Rtn. P. Prasad with the Trailblazers Tamil Nadu 2026 certificate and memento' },
    ],
    video: 's5_5r0_pkqo',
    source: 'https://www.youtube.com/watch?v=s5_5r0_pkqo',
    featured: true,
  },
  {
    id: 'times-business-2026',
    title: 'Affordable Housing Project of 2026',
    organisation: 'Times Business Awards Chennai',
    year: '2026',
    recipient: 'i5 Housing & Properties LLP',
    text: 'Recognised with the Affordable Housing Project of 2026 award at the Times Business Awards Chennai 2026, held at Hilton Chennai.',
    photos: [
      { src: local('award-times-business-2026-certificate'), alt: 'Times Business Awards Chennai 2026 Certificate of Excellence: i5 Housing & Properties LLP, Affordable Housing Project of 2026' },
      { src: local('times-business-2026-award'), alt: 'Rtn. P. Prasad receiving the Times Business Awards Chennai 2026 trophy and certificate of excellence' },
      { src: local('times-business-2026'), alt: 'Rtn. P. Prasad at the Times Business Awards Chennai 2026' },
    ],
    video: 'qDHtkjE_2ZY',
    source: 'https://www.youtube.com/watch?v=qDHtkjE_2ZY',
    featured: true,
  },
  {
    id: 'trendsetters',
    title: 'Trendsetters',
    organisation: 'The Times of India',
    year: '2022 & 2024',
    recipient: 'i5 Housing & Properties',
    text: 'Twice recognised among The Times of India Trendsetters, in 2022 and again in 2024.',
    photos: [
      { src: local('award-trendsetters-2024-plaque'), alt: 'The Times of India Trendsetters 2024 plaque: P. Prasad, Chairman, i5 Housing & Properties, 30 June 2024, Chennai' },
      { src: local('trendsetters-2024'), alt: 'Rtn. P. Prasad receiving the Trendsetters 2024 honour for i5 Housing & Properties LLP' },
      { src: local('trendsetters-frame'), alt: 'Rtn. P. Prasad, Founder, i5 Housing & Properties LLP, receiving the Trendsetters of Tamil Nadu frame' },
      { src: local('trendsetters-stage'), alt: 'Rtn. P. Prasad on stage at Trendsetters of Tamil Nadu, The Times of India' },
      { src: local('trendsetters-group'), alt: 'Honourees on stage at Trendsetters of Tamil Nadu, The Times of India' },
    ].concat(range('trend_setter_', [1, 2, 3, 4, 5, 6, 7, 8]).map((src) => ({ src, alt: 'i5 Housing & Properties at The Times of India Trendsetters' }))),
    source: SOURCES.md,
    featured: true,
  },
  {
    id: 'emerging-icon-2019',
    title: 'Emerging Icon',
    organisation: 'The Times of India',
    year: '2019',
    recipient: 'i5 Housing & Properties',
    text: 'Recognised as an Emerging Icon by The Times of India in 2019.',
    photos: range('times_emerging_', [1, 2, 3, '3b', 4, 5, 6, 7, 8, '8b']).map((src) => ({ src, alt: 'i5 Housing & Properties at Times Emerging Icons' })),
    source: SOURCES.md,
    featured: true,
  },
  {
    id: 'news18-2022',
    title: 'Best Farm Land Promoter in Chennai',
    organisation: 'News18 Tamil Nadu Property Awards',
    year: '2022',
    recipient: 'i5 Housing & Properties',
    text: 'Presented to i5 Housing & Properties for Best Farm Land Promoter in Chennai at the News18 Tamil Nadu Property Awards 2022.',
    photos: [
      { src: local('award-news18-2022-certificate'), alt: 'News18 Tamil Nadu Property Awards 2022 certificate presented to i5 Housing & Properties for Best Farm Land Promoter in Chennai' },
      { src: local('news18-2022-stage'), alt: 'Rtn. P. Prasad receiving the News18 Tamil Nadu Property Award 2022' },
      { src: local('news18-2022-trophy'), alt: 'Rtn. P. Prasad with the News18 Property Awards 2022 trophy' },
      { src: local('news18-2022-speech'), alt: 'Rtn. P. Prasad addressing the News18 Property Awards 2022 with the trophy in hand' },
      { src: local('news18-2022-address'), alt: 'Rtn. P. Prasad speaking at the News18 Property Awards 2022' },
    ].concat(range('news18_2022_', [2, 3, 4, 5, 7, 8, 9, 10, 11]).map((src) => ({ src, alt: 'i5 Housing & Properties at the News18 Property Awards 2022' }))),
    source: SOURCES.gallery,
    featured: true,
  },
  {
    id: 'crs-2026',
    title: 'Valued Partner, Chennai Retail Summit',
    organisation: 'Retailers Association of India',
    year: '2026',
    recipient: 'i5 Housing & Properties',
    text: 'Appreciation from the Retailers Association of India for i5 Housing & Properties’ partnership at the Chennai Retail Summit (CRS) 2026, 19 August 2026, ITC Grand Chola, Chennai.',
    photos: [
      { src: local('award-crs-2026-plaque'), alt: 'Retailers Association of India plaque thanking i5 Housing & Properties for its partnership at the Chennai Retail Summit 2026' },
      { src: local('award-crs-2026-plate'), alt: 'Close-up of the Chennai Retail Summit 2026 appreciation plate, 19 August 2026, ITC Grand Chola, Chennai' },
    ],
    source: 'Plaque supplied by i5',
  },
  {
    id: 'prime-2026',
    title: 'Trusted Real Estate Wealth of the Year',
    organisation: 'Realty Express Prime Awards',
    year: '2026',
    recipient: 'i5 Housing & Properties LLP',
    text: 'Named Trusted Real Estate Wealth of the Year at the Realty Express Prime Awards 2026, celebrating excellence in the real estate industry.',
    photos: [{ src: local('award-prime-2026-trophy'), alt: 'Realty Express Prime Awards 2026 trophy: i5 Housing and Properties LLP, Trusted Real Estate Wealth of the Year' }],
    video: '4oDx6DLKUJQ',
    source: 'https://www.youtube.com/watch?v=4oDx6DLKUJQ',
  },
  {
    id: 'madras-marathon-2026',
    title: 'Title Sponsor',
    organisation: 'Modern Madras Marathon, Edition 4',
    year: '2026',
    recipient: 'i5 Housing & Properties',
    text: 'Presented to i5 Housing & Properties as Title Sponsor, in gratitude for its support in promoting a drug-free Tamil Nadu through the marathon, 16 August 2026, Besant Nagar, Chennai.',
    photos: [{ src: local('award-madras-marathon-2026-certificate'), alt: 'Modern Madras Marathon Edition 4 framed certificate presented to Title Sponsor i5 Housing & Properties, 16 August 2026, Besant Nagar, Chennai' }],
    source: 'Certificate supplied by i5',
  },
  {
    id: 'naredco-2026',
    title: 'NAREDCO Tamil Nadu Membership',
    organisation: 'National Real Estate Development Council, Tamil Nadu',
    year: '2026–27',
    recipient: 'P. Prasad, i5 Housing & Properties LLP',
    text: 'Annual membership of NAREDCO Tamil Nadu, renewed for the financial year 2026–2027.',
    photos: [{ src: local('award-naredco-2026-certificate'), alt: 'NAREDCO Tamil Nadu Certificate of Membership for P. Prasad, i5 Housing & Properties LLP, financial year 2026–2027' }],
    source: 'Certificate supplied by i5',
  },
  {
    id: 'sels-2026',
    title: 'Secretary Elect Learning Seminar, SELS 2026',
    organisation: 'Rotary International District 3234',
    year: '2026',
    recipient: 'Rtn. P. Prasad, Rotary Club of Chennai Prestige',
    text: 'Rtn. P. Prasad of the Rotary Club of Chennai Prestige completed the Secretary Elect Learning Seminar of Rotary International District 3234 with merit and leadership skills.',
    photos: [{ src: local('award-sels-2026-certificate'), alt: 'Rotary District 3234 SELS 2026 graduation certificate for Rtn. Prasad P, Rotary Club of Chennai Prestige' }],
    source: 'Certificate supplied by i5',
  },
  {
    id: 'richness-creator-2025',
    title: 'Special Partner, New Year New You 2026',
    organisation: 'Richness Creator',
    year: '2025',
    recipient: 'i5 Housing & Properties',
    text: 'A token of gratitude from Richness Creator to i5 Housing & Properties as Special Partner of New Year New You 2026, held on 13 and 14 December 2025.',
    photos: [{ src: local('award-richness-creator-2026-trophy'), alt: 'Richness Creator New Year New You 2026 trophy thanking Special Partner i5 Housing & Properties, 13 and 14 December 2025' }],
    source: 'Trophy supplied by i5',
  },
];

export const featuredAwards = awards.filter((a) => a.featured);

/** The award pieces themselves (trophies, certificates, plaques), shown one by one in the Honours showcase. */
export type Showpiece = {
  id: string;
  award: string;
  src: string;
  alt: string;
  /** width / height of the image */
  ratio: number;
  kind: 'Trophy' | 'Certificate' | 'Plaque';
  title: string;
  by: string;
  when: string;
  honouree: string;
};

export const showcase: Showpiece[] = [
  {
    id: 'trailblazers-trophy',
    award: 'trailblazers-2026',
    src: local('award-trailblazers-2026-trophy'),
    alt: 'Trailblazers Tamil Nadu 2026 crystal trophy with the portrait of Rtn. P. Prasad and the i5 Housing & Properties logo',
    ratio: 840 / 1480,
    kind: 'Trophy',
    title: 'Trailblazers Tamil Nadu',
    by: 'The Times of India',
    when: '25 June 2026 · Chennai',
    honouree: 'Rtn. P. Prasad, Founder & Managing Director',
  },
  {
    id: 'times-business-certificate',
    award: 'times-business-2026',
    src: local('award-times-business-2026-certificate'),
    alt: 'Times Business Awards Chennai 2026 Certificate of Excellence for i5 Housing & Properties LLP, Affordable Housing Project of 2026',
    ratio: 1600 / 1129,
    kind: 'Certificate',
    title: 'Affordable Housing Project of 2026',
    by: 'Times Business Awards Chennai',
    when: '2026 · Certificate of Excellence',
    honouree: 'i5 Housing & Properties LLP',
  },
  {
    id: 'prime-trophy',
    award: 'prime-2026',
    src: local('award-prime-2026-trophy'),
    alt: 'Realty Express Prime Awards 2026 trophy for i5 Housing and Properties LLP, Trusted Real Estate Wealth of the Year',
    ratio: 745 / 1727,
    kind: 'Trophy',
    title: 'Trusted Real Estate Wealth of the Year',
    by: 'Realty Express Prime Awards',
    when: '2026',
    honouree: 'i5 Housing & Properties LLP',
  },
  {
    id: 'news18-certificate',
    award: 'news18-2022',
    src: local('award-news18-2022-certificate'),
    alt: 'News18 Tamil Nadu Property Awards 2022 certificate: Best Farm Land Promoter in Chennai, presented to i5 Housing & Properties',
    ratio: 1214 / 1600,
    kind: 'Certificate',
    title: 'Best Farm Land Promoter in Chennai',
    by: 'News18 Tamil Nadu Property Awards',
    when: '2022',
    honouree: 'i5 Housing & Properties',
  },
  {
    id: 'trailblazers-certificate',
    award: 'trailblazers-2026',
    src: local('award-trailblazers-2026-certificate'),
    alt: 'The Times of India Trailblazers Tamil Nadu certificate recognising Rtn. P. Prasad for remarkable success and achievements',
    ratio: 1600 / 1056,
    kind: 'Certificate',
    title: 'For remarkable success & achievements',
    by: 'Trailblazers Tamil Nadu · The Times of India',
    when: '25 June 2026 · Chennai',
    honouree: 'Rtn. P. Prasad',
  },
  {
    id: 'trendsetters-plaque',
    award: 'trendsetters',
    src: local('award-trendsetters-2024-plaque'),
    alt: 'The Times of India Trendsetters 2024 plaque with the portrait of P. Prasad, Chairman, i5 Housing & Properties',
    ratio: 975 / 1260,
    kind: 'Plaque',
    title: 'Trendsetters 2024',
    by: 'The Times of India',
    when: '30 June 2024 · Chennai',
    honouree: 'P. Prasad, Chairman',
  },
  {
    id: 'crs-plaque',
    award: 'crs-2026',
    src: local('award-crs-2026-plaque'),
    alt: 'Retailers Association of India plaque for i5 Housing & Properties, Chennai Retail Summit 2026',
    ratio: 1015 / 1500,
    kind: 'Plaque',
    title: 'Valued Partner, Chennai Retail Summit',
    by: 'Retailers Association of India',
    when: '19 August 2026 · ITC Grand Chola',
    honouree: 'i5 Housing & Properties',
  },
  {
    id: 'madras-marathon-certificate',
    award: 'madras-marathon-2026',
    src: local('award-madras-marathon-2026-certificate'),
    alt: 'Modern Madras Marathon Edition 4 framed certificate for Title Sponsor i5 Housing & Properties',
    ratio: 1080 / 1540,
    kind: 'Certificate',
    title: 'Title Sponsor',
    by: 'Modern Madras Marathon, Edition 4',
    when: '16 August 2026 · Besant Nagar, Chennai',
    honouree: 'i5 Housing & Properties',
  },
  {
    id: 'naredco-certificate',
    award: 'naredco-2026',
    src: local('award-naredco-2026-certificate'),
    alt: 'NAREDCO Tamil Nadu Certificate of Membership for P. Prasad, i5 Housing & Properties LLP',
    ratio: 1400 / 1050,
    kind: 'Certificate',
    title: 'Certificate of Membership',
    by: 'NAREDCO Tamil Nadu',
    when: 'Financial year 2026–2027',
    honouree: 'P. Prasad, i5 Housing & Properties LLP',
  },
  {
    id: 'richness-creator-trophy',
    award: 'richness-creator-2025',
    src: local('award-richness-creator-2026-trophy'),
    alt: 'Richness Creator New Year New You 2026 trophy for Special Partner i5 Housing & Properties',
    ratio: 770 / 1820,
    kind: 'Trophy',
    title: 'Special Partner, New Year New You 2026',
    by: 'Richness Creator',
    when: '13 & 14 December 2025',
    honouree: 'i5 Housing & Properties',
  },
  {
    id: 'sels-certificate',
    award: 'sels-2026',
    src: local('award-sels-2026-certificate'),
    alt: 'Rotary District 3234 SELS 2026 graduation certificate for Rtn. Prasad P, Rotary Club of Chennai Prestige',
    ratio: 1600 / 1101,
    kind: 'Certificate',
    title: 'Secretary Elect Learning Seminar',
    by: 'Rotary International District 3234',
    when: 'SELS 2026 · With merit and leadership skills',
    honouree: 'Rtn. P. Prasad, Rotary Club of Chennai Prestige',
  },
];
