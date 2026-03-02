import type { BrandsData } from "../types/brands.types";

export const BRANDS_DATA: BrandsData = {
  eyebrow: "Nuestros socios",
  subtitle: "(confían en nosotros)",
  brands: [
    {
      id: 1,
      name: "Fuerza Skate Co.",
      svg: `<svg viewBox="0 0 160 60" fill="none" xmlns="http://www.w3.org/2000/svg" width="120" height="45">
        <rect x="2" y="2" width="56" height="56" rx="4" stroke="currentColor" stroke-width="2.5"/>
        <text x="31" y="22" font-family="serif" font-size="11" font-weight="700" fill="currentColor" text-anchor="middle">FSC</text>
        <line x1="12" y1="30" x2="50" y2="30" stroke="currentColor" stroke-width="1.5"/>
        <text x="31" y="44" font-family="serif" font-size="7" fill="currentColor" text-anchor="middle" letter-spacing="2">SKATE CO.</text>
        <text x="100" y="28" font-family="Arial" font-size="19" font-weight="800" fill="currentColor" letter-spacing="-1">FUERZA</text>
        <text x="100" y="46" font-family="Arial" font-size="10" fill="currentColor" letter-spacing="4">EST. 2018</text>
      </svg>`,
    },
    {
      id: 2,
      name: "Brava Studio",
      svg: `<svg viewBox="0 0 140 60" fill="none" xmlns="http://www.w3.org/2000/svg" width="110" height="45">
        <circle cx="30" cy="30" r="26" stroke="currentColor" stroke-width="2"/>
        <circle cx="30" cy="30" r="16" stroke="currentColor" stroke-width="1"/>
        <text x="30" y="34" font-family="serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">B</text>
        <text x="82" y="26" font-family="Georgia, serif" font-size="18" font-weight="400" fill="currentColor" letter-spacing="1">BRAVA</text>
        <text x="82" y="42" font-family="Arial" font-size="8" fill="currentColor" letter-spacing="5">STUDIO</text>
      </svg>`,
    },
    {
      id: 3,
      name: "Caos Wear",
      svg: `<svg viewBox="0 0 160 60" fill="none" xmlns="http://www.w3.org/2000/svg" width="130" height="45">
        <text x="8" y="44" font-family="Impact, Arial Black" font-size="38" font-weight="900" fill="currentColor" letter-spacing="-2">CAOS</text>
        <line x1="8" y1="48" x2="118" y2="48" stroke="currentColor" stroke-width="2"/>
        <text x="8" y="58" font-family="Arial" font-size="7" fill="currentColor" letter-spacing="6">WEAR · BUE</text>
      </svg>`,
    },
    {
      id: 4,
      name: "Ritual Denim",
      svg: `<svg viewBox="0 0 160 60" fill="none" xmlns="http://www.w3.org/2000/svg" width="125" height="45">
        <polygon points="30,4 56,30 30,56 4,30" stroke="currentColor" stroke-width="2" fill="none"/>
        <text x="30" y="35" font-family="serif" font-size="13" font-weight="700" fill="currentColor" text-anchor="middle">R</text>
        <text x="72" y="28" font-family="Georgia, serif" font-size="17" font-weight="400" fill="currentColor" letter-spacing="2">RITUAL</text>
        <text x="72" y="44" font-family="Arial" font-size="8" fill="currentColor" letter-spacing="5">DENIM</text>
      </svg>`,
    },
    {
      id: 5,
      name: "Norte Supply",
      svg: `<svg viewBox="0 0 160 60" fill="none" xmlns="http://www.w3.org/2000/svg" width="130" height="45">
        <path d="M4 52 L4 8 L28 40 L28 8" stroke="currentColor" stroke-width="3" stroke-linejoin="round" fill="none"/>
        <text x="46" y="36" font-family="Arial" font-size="21" font-weight="700" fill="currentColor" letter-spacing="-0.5">NORTE</text>
        <text x="46" y="50" font-family="Arial" font-size="8" fill="currentColor" letter-spacing="5">SUPPLY CO.</text>
      </svg>`,
    },
    {
      id: 6,
      name: "Posta Collective",
      svg: `<svg viewBox="0 0 160 60" fill="none" xmlns="http://www.w3.org/2000/svg" width="130" height="45">
        <rect x="4" y="14" width="32" height="32" rx="2" fill="currentColor"/>
        <text x="20" y="36" font-family="serif" font-size="16" font-weight="700" fill="white" text-anchor="middle">P</text>
        <text x="50" y="28" font-family="Georgia, serif" font-size="16" font-weight="600" fill="currentColor" letter-spacing="1">POSTA</text>
        <text x="50" y="44" font-family="Arial" font-size="8" fill="currentColor" letter-spacing="4">COLLECTIVE</text>
      </svg>`,
    },
  ],
};