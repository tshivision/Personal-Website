// Creator media kit (/media-kit). Update these numbers each month from the
// Instagram Professional Dashboard / Edits; the page lays itself out from this file.

export const KIT = {
  year: 2026,
  handle: '@tianstravel',
  instagram: 'https://www.instagram.com/tianstravel',
  base: 'Bangkok, Thailand',
  languages: ['English', 'Chinese'],
  niches: ['Travel', 'Personal Finance', 'AI Tools'],
  summary:
    'The smart way to live abroad: travel, money and AI tools that make it cheaper and easier.',
  about:
    'I’m a product designer and digital nomad in Bangkok with 5+ years building fintech products. My reels show the smart side of life abroad: how to pay like a local, what a month in Bangkok really costs, which rooftop is free, and how I use AI to run my money. My audience spans North America and Asia: curious professionals who want to see more of the world without overpaying for it.',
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

  // Reel engagement totals for reels posted in this period (Buffer).
  engagement: {
    period: 'Nov 30 – Dec 29, 2026',
    reels: 15,
    items: [
      { label: 'Saves', value: '1.9K' },
      { label: 'Likes', value: '1.2K' },
      { label: 'Shares', value: '932' },
      { label: 'Comments', value: '73' },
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
      items: ['Banking, cards and payments for life abroad', 'Budgeting and personal finance apps', 'Money tools, explained by a fintech designer'],
    },
    {
      title: 'AI Tools',
      items: ['AI tool demos and real workflows', 'Apps and gadgets for life on the move', 'Honest reviews from a product designer'],
    },
    {
      title: 'UGC & Brand Content',
      items: ['Short-form video (Reels / TikTok)', 'Product showcases and demos', 'Brand storytelling'],
    },
  ],

  partners: [
    'Hotels, stays and travel services',
    'Fintech, banking and payment apps',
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
  viewers?: number; // Instagram Insights "viewers"
  reached?: number; // accounts reached (Buffer); counted differently from viewers
  watch?: string; // average watch time, e.g. '18s'
  nonFollowers?: number; // % of viewers who don't follow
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
    kind: 'Travel · Pay like a local',
    title: '2 apps to pay like a local in Thailand',
    cover: '/media-kit/thai-bank-apps.webp',
    views: 22843,
    reached: 18770,
    watch: '19s',
    nonFollowers: 91.1,
    likes: 358,
    comments: 49,
    shares: 631,
    saves: 887,
    follows: 50,
    profileVisits: 113,
  },
  {
    kind: 'Travel · Hidden gems',
    title: 'Secret cafe in a 100-year-old garden',
    cover: '/media-kit/garden-cafe.webp',
    views: 21299,
    reached: 17081,
    watch: '14s',
    likes: 518,
    comments: 16,
    shares: 388,
    saves: 1017,
  },
  {
    kind: 'Travel · Free vs paid',
    title: 'Same building, 2 rooftops: one is free',
    cover: '/media-kit/bangkok-rooftops.webp',
    views: 20691,
    reached: 16102,
    watch: '13s',
    nonFollowers: 94.5,
    likes: 250,
    comments: 12,
    shares: 414,
    saves: 682,
    follows: 11,
    profileVisits: 34,
  },
  {
    kind: 'Personal finance · Cost of living',
    title: 'Bangkok $827/month condo tour',
    cover: '/media-kit/bangkok-condo.webp',
    views: 7071,
    reached: 4443,
    watch: '25s',
    nonFollowers: 71.1,
    likes: 169,
    comments: 33,
    shares: 41,
    saves: 45,
    follows: 10,
    profileVisits: 168,
  },
  {
    kind: 'AI tools · Personal finance',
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
