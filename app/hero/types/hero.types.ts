export interface HeroData {
  eyebrow: string;
  headline: string[];
  subtitle: string;
  cta: {
    label: string;
    href: string;
  };
}

export interface MarqueeImage {
  id: number;
  src: string;
  alt: string;
}

export interface HeroCTAProps {
  label: string;
  href: string;
}

export interface HeroMarqueeProps {
  images: MarqueeImage[];
}