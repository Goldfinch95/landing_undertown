export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSocial {
  label: string;
  href: string;
  icon: string; // font awesome class
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterData {
  brand: string;
  tagline: string;
  cta: {
    label: string;
    href: string;
  };
  columns: FooterColumn[];
  socials: FooterSocial[];
  legal: FooterLink[];
  copyright: string;
  developer: {
    text: string;
    name: string;
    href: string;
  };
}