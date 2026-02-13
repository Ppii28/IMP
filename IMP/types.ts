
export type AppView = 'home' | 'logo' | 'tagline' | 'description' | 'video';

export interface LogoRequirement {
  brandName: string;
  keywords: string;
  logoColor: string;
  bgColor: string;
}

export interface GeneratedLogo {
  id: string;
  url: string;
}

export interface TaglineRequirement {
  productDetails: string;
}

export interface DescriptionRequirement {
  details: string;
  image?: string; // base64
}

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark'
}
