import { Course, GearItem, Spotlight, Resource } from './types';

export const COURSES: Course[] = [
  {
    id: '1',
    slug: 'streaming-101',
    title: 'Streaming 101: From Zero to Live',
    description: 'Master the fundamentals of streaming. Setup your first stream, engage your audience, and build a consistent schedule.',
    instructor: 'Alex "StreamPro" Chen',
    duration: '12 Hours',
    modules: 8,
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
    category: 'streaming'
  },
  {
    id: '2',
    slug: 'obs-masterclass',
    title: 'OBS Studio Masterclass',
    description: 'Deep dive into OBS Studio. Professional scenes, filters, plugins, and optimization for the best quality.',
    instructor: 'Sarah Tech',
    duration: '6 Hours',
    modules: 5,
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=800',
    category: 'streaming'
  },
  {
    id: '3',
    slug: 'video-editing-streamers',
    title: 'Video Editing for Streamers',
    description: 'Learn how to turn your VODs into viral YouTube content using DaVinci Resolve and Premiere Pro.',
    instructor: 'Marcus Edits',
    duration: '15 Hours',
    modules: 10,
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800',
    category: 'editing'
  },
  {
    id: '4',
    slug: 'casino-streaming-pro',
    title: 'Casino Game Streaming Pro',
    description: 'The definitive guide to streaming casino games. Legal compliance, setup, and audience engagement for high-stakes content.',
    instructor: 'Platinum Creator Team',
    duration: '10 Hours',
    modules: 7,
    image: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&q=80&w=800',
    category: 'sponsored',
    isSponsored: true
  },
  {
    id: '5',
    slug: 'thumbnail-design',
    title: 'Thumbnail Design That Works',
    description: 'Master the art of the click. Psychology-driven thumbnail design for maximum CTR.',
    instructor: 'Visual Vibe',
    duration: '4 Hours',
    modules: 4,
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800',
    category: 'growth'
  },
  {
    id: '6',
    slug: 'monetization-sponsorships',
    title: 'Monetization & Sponsorships',
    description: 'How to pitch to brands, build a media kit, and diversify your income streams.',
    instructor: 'Business of Live',
    duration: '8 Hours',
    modules: 6,
    image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&q=80&w=800',
    category: 'monetization'
  }
];

export const GEAR: GearItem[] = [
  {
    id: 'g1',
    name: 'Sony A7 IV',
    brand: 'Sony',
    category: 'camera',
    price: '$2,499',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800',
    affiliateLink: 'https://amazon.com',
    description: 'The gold standard for creator cameras. Incredible autofocus and low-light performance.'
  },
  {
    id: 'g2',
    name: 'Shure SM7B',
    brand: 'Shure',
    category: 'audio',
    price: '$399',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=800',
    affiliateLink: 'https://amazon.com',
    description: 'The legendary broadcast microphone used by top streamers and podcasters worldwide.'
  },
  {
    id: 'g3',
    name: 'Elgato Stream Deck MK.2',
    brand: 'Elgato',
    category: 'deck',
    price: '$149',
    image: 'https://images.unsplash.com/photo-1614144493832-d32967a180a3?auto=format&fit=crop&q=80&w=800',
    affiliateLink: 'https://amazon.com',
    description: '15 LCD keys to control your apps and tools. Trigger actions in OBS, Twitch, and more.'
  },
  {
    id: 'g4',
    name: 'Platinum Casino Creator Kit',
    brand: 'Platinum Casino',
    category: 'sponsored',
    price: '$1,299',
    image: 'https://images.unsplash.com/photo-1511193311914-0346f16efe90?auto=format&fit=crop&q=80&w=800',
    affiliateLink: 'https://platinum-casino.com',
    description: 'Everything you need to start your casino streaming journey. Includes high-end camera, mic, and exclusive partner perks.',
    isSponsored: true
  }
];

export const SPOTLIGHTS: Spotlight[] = [
  {
    id: 's1',
    name: 'Marcus "Neon" Rivera',
    title: '0 to 10K Followers in 6 Months',
    story: 'Marcus used our "Viral Strategy" course to explode his TikTok presence and bridge his audience to Twitch.',
    metrics: [
      { label: 'Followers', value: '12.5K' },
      { label: 'Avg Viewers', value: '450' }
    ],
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's2',
    name: 'Elena "SlotsQueen"',
    title: 'Casino Streaming: How I Make $5K/month',
    story: 'Elena partnered with Platinum Casino through our academy and now streams full-time to a global audience.',
    metrics: [
      { label: 'Monthly Revenue', value: '$5,200' },
      { label: 'Sponsorships', value: '3' }
    ],
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800',
    isSponsored: true
  }
];

export const RESOURCES: Resource[] = [
  {
    id: 'r1',
    title: 'Cyberpunk Overlay Pack',
    description: 'Complete stream overlay set with alerts, webcam frames, and transitions.',
    type: 'overlay',
    downloadUrl: '#',
    image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'r2',
    title: 'Lo-Fi Beats for Streams',
    description: '100% royalty-free music for your background. Safe for Twitch and YouTube.',
    type: 'music',
    downloadUrl: '#',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800'
  }
];
