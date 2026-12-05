// Creator media kit (/media-kit). Update these numbers each month from the
// Instagram Professional Dashboard / Edits; the page lays itself out from this file.

export const KIT = {
  year: 2026,
  handle: '@tianstravel',
  instagram: 'https://www.instagram.com/tianstravel',
  base: 'Bangkok, Thailand',
  languages: ['English', 'Chinese'],
  niches: ['Travel', 'Lifestyle', 'Food', 'Experiences'],
  summary:
    'Bangkok-based international content creator sharing travel, lifestyle, food and unique experiences across Asia and beyond.',
  about:
    'I create short-form video that captures places, experiences and stories from an authentic, personal perspective. My audience spans North America and Asia: people who want to discover new places, cultures and experiences.',

  period: 'Nov 4 – Dec 3, 2026',

  // Headline stats (Professional Dashboard). `prefix` is shown before the number.
  reach: [
    { label: 'Content views', value: 74025, note: 'last 30 days' },
    { label: 'Unique viewers', value: 30196, note: 'last 30 days' },
    { label: 'Instagram followers', value: 3209, note: 'and growing' },
    { label: 'Profile visits', value: 2200, note: 'last 30 days' },
    { label: 'Reel interactions', value: 2900, note: 'last 30 days' },
    { label: 'Net new followers', value: 84, prefix: '+', note: 'last 30 days' },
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
      items: ['Hotel and accommodation features', 'Destination and tourism content', 'Local experiences and attractions'],
    },
    {
      title: 'Food & Lifestyle',
      items: ['Restaurant and cafe features', 'Food and beverage content', 'Lifestyle and wellness experiences'],
    },
    {
      title: 'UGC & Brand Content',
      items: [
        'Short-form video (Reels / TikTok)',
        'Product showcases and demos',
        'Social media photography',
        'Brand storytelling',
      ],
    },
  ],

  partners: [
    'Hotels and boutique stays',
    'Restaurants, cafes and hospitality',
    'Tourism boards and travel companies',
    'Lifestyle, wellness and consumer brands',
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
    kind: 'Travel tips · Thailand',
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
    kind: 'Bangkok living',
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
    kind: 'Money · AI tools',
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
  {
    kind: 'Food · Bangkok cafe',
    title: 'Bangkok cafe feature',
    nonFollowers: 84.4,
    likes: 83,
    comments: 5,
    shares: 62,
    saves: 144,
  },
];
