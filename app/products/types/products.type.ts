export interface Product {
  id: number;
  brand: string;
  tagline: string;
  description: string;
  image: string;
  tag: string;
  href: string;
}

export interface ProductData {
  eyebrow: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  description: string;
  cta: string;
  drops: Product[];
}