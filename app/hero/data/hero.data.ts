import type { HeroData, MarqueeImage } from "../types/hero.types";

export const HERO_DATA: HeroData = {
  eyebrow: "Arte sobre piel, con técnica y pasión.",
  headline: ["Tu piel", "tu lienzo."],
  subtitle:
    "Diseños únicos, hechos a mano por tatuadores expertos.",
  cta: {
    label: "Reservá tu turno",
    href: "#tendencias",
  },
};

export const MARQUEE_IMAGES: MarqueeImage[] = [
  {
    id: 1,
    src: "/Tattos/tatto.jpg",
    alt: "Chico con buzo oversized en la calle",
  },
  {
    id: 2,
    src: "/Tattos/tatto_two.jpg",
    alt: "Outfit callejero femenino",
  },
  {
    id: 3,
    src: "/Tattos/tatto_three.jpg",
    alt: "Look urbano con campera",
  },
  {
    id: 4,
    src: "/Tattos/tatto_four.jpg",
    alt: "Detalle de ropa en percha",
  },
  {
    id: 5,
    src: "/Tattos/tatto_five.jpg",
    alt: "Zapatillas y ropa casual",
  },
  
];