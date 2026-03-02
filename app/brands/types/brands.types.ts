export interface Brand {
  id: number;
  name: string;
  svg: string; // inline SVG string
}

export interface BrandsData {
  eyebrow: string;
  subtitle: string;
  brands: Brand[];
}