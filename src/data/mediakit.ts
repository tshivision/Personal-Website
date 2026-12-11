// Creator media kit (/media-kit). Update these numbers each month from the
// Instagram Professional Dashboard / Edits; the page lays itself out from this file.

export const KIT = {
  year: 2026,
  handle: '@tianstravel',
  instagram: 'https://www.instagram.com/tianstravel',
  base: 'Bangkok, Thailand',
  languages: ['English', 'Chinese'],
  niches: ['Travel', 'Money & Investing', 'AI & Tech', 'Life Abroad'],
  summary:
    'Bangkok-based creator making travel, money and AI fun and useful: where to go, how to pay for it, and the tools that make life abroad easier.',
  about:
    'I’m a product designer and investor living as a digital nomad in Asia. My reels mix great finds with practical know-how: how to pay like a local, what a month in Bangkok really costs, and how I use AI to run my money. My audience spans North America and Asia: curious people who want to see more of the world and be smart about money while they do it.',
  period: 'Nov 11 – Dec 10, 2026',

  // Headline stats (Professional Dashboard). `prefix` is shown before the number.
  reach: [
    { label: 'Content views', value: 104640, note: 'last 30 days' },
    { label: 'Unique viewers', value: 43130, note: 'last 30 days' },
    { label: 'Instagram followers', value: 3224, note: 'and growing' },
    { label: 'Profile visits', value: 2200, note: 'last 30 days' },
    { label: 'Reel interactions', value: 2900, note: 'last 30 days' },
    { label: 'Net new followers', value: 88, prefix: '+', note: 'last 30 days' },
  ],

  // Reel engagement totals (Edits export).
  engagement: {
    period: 'Nov 4 – Dec 4, 2026',
    reels: 14,
    items: [
      { label: 'Saves', value: '1.2K' },
      { label: 'Likes', value: '1.1K' },
      { label: 'Shares', value: '801' },
      { label: 'Comments', value: '108' },
    ],
  },

  countries: [
    { name: 'Canada', code: 'CA', pct: 25.3 },
    { name: 'China', code: 'CN', pct: 17.7 },
    { name: 'United States', code: 'US', pct: 13.5 },
    { name: 'Thailand', code: 'TH', pct: 7.1 },
    { name: 'South Korea', code: 'KR', pct: 6.2 },
  ],
  cities: [
    { name: 'Toronto', pct: 21.9 },
    { name: 'Bangkok', pct: 10.9 },
    { name: 'Seoul', pct: 8.3 },
    { name: 'Shanghai', pct: 6.3 },
    { name: 'Hong Kong', pct: 5.1 },
  ],
  ages: [
    { name: '18–24', pct: 5.3 },
    { name: '25–34', pct: 36.1 },
    { name: '35–44', pct: 41.6 },
    { name: '45–54', pct: 10.7 },
    { name: '55–64', pct: 4.0 },
    { name: '65+', pct: 2.0 },
  ],
  gender: { women: 56.9, men: 43.1 },
  audienceLanguages: [
    { name: 'English', pct: 67.0 },
    { name: 'Chinese', pct: 10.7 },
    { name: 'Korean', pct: 5.4 },
    { name: 'Thai', pct: 4.6 },
    { name: 'Spanish', pct: 2.0 },
  ],

  services: [
    {
      title: 'Travel & Hospitality',
      items: ['Hotels, stays and coliving', 'Restaurants, cafes and local experiences', 'Destinations and travel services'],
    },
    {
      title: 'Money & Fintech',
      items: ['Investing and brokerage apps', 'Banking and payments for life abroad', 'Budgeting and personal finance tools'],
    },
    {
      title: 'AI & Tech',
      items: ['AI tool demos and real workflows', 'Apps and gadgets for life on the move', 'Honest reviews from a product designer'],
    },
    {
      title: 'UGC & Brand Content',
      items: ['Short-form video (Reels / TikTok)', 'Product showcases and demos', 'Brand storytelling'],
    },
  ],

  partners: [
    'Hotels, stays and travel services',
    'Fintech and investing apps',
    'AI and tech tools',
    'Food, lifestyle and wellness brands',
  ],
} as const;

// Recent reels, shown as cards in this order. Covers live in public/media-kit/ (3:4).
export interface Reel {
  kind: string; // small label above the title
  title: string;
  url?: string; // link to the reel
  cover?: string;
  views?: number;
  viewers?: number;
  watch?: string; // average watch time, e.g. '18s'
  nonFollowers: number; // % of viewers who don't follow
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  follows?: number;
  profileVisits?: number;
  partner?: string; // brand name if it was a collaboration
}

export const REELS: Reel[] = [
  {
    kind: 'Travel tips · Money',
    title: '2 apps to pay like a local in Thailand',
    cover: '/media-kit/thai-bank-apps.webp',
    views: 20638,
    viewers: 15640,
    watch: '18s',
    nonFollowers: 91.1,
    likes: 330,
    comments: 40,
    shares: 565,
    saves: 776,
    follows: 50,
    profileVisits: 113,
  },
  {
    kind: 'Bangkok nightlife · Free finds',
    title: 'Same building, 2 rooftops: one is free',
    cover: '/media-kit/bangkok-rooftops.webp',
    views: 12499,
    viewers: 9665,
    watch: '13s',
    nonFollowers: 94.5,
    likes: 174,
    comments: 8,
    shares: 219,
    saves: 472,
    follows: 11,
    profileVisits: 34,
  },
  {
    kind: 'Bangkok living · Cost of living',
    title: 'Bangkok $827/month condo tour',
    cover: '/media-kit/bangkok-condo.webp',
    views: 6809,
    viewers: 4304,
    watch: '25s',
    nonFollowers: 71.1,
    likes: 167,
    comments: 31,
    shares: 40,
    saves: 43,
    follows: 10,
    profileVisits: 168,
  },
  {
    kind: 'AI tools · Money',
    title: 'Using Claude to analyse my expenses',
    cover: '/media-kit/claude-expenses.webp',
    views: 5989,
    viewers: 3279,
    watch: '12s',
    nonFollowers: 72.5,
    likes: 98,
    comments: 325,
    shares: 24,
    saves: 79,
    follows: 31,
    profileVisits: 105,
  },
];
