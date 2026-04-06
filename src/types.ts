export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  modules: number;
  image: string;
  category: 'streaming' | 'editing' | 'growth' | 'monetization' | 'sponsored';
  isSponsored?: boolean;
}

export interface GearItem {
  id: string;
  name: string;
  brand: string;
  category: 'camera' | 'audio' | 'lighting' | 'capture' | 'deck' | 'accessory' | 'sponsored';
  price: string;
  image: string;
  affiliateLink: string;
  description: string;
  isSponsored?: boolean;
}

export interface Spotlight {
  id: string;
  name: string;
  title: string;
  story: string;
  metrics: {
    label: string;
    value: string;
  }[];
  image: string;
  isSponsored?: boolean;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'template' | 'overlay' | 'music' | 'background';
  downloadUrl: string;
  image: string;
}
