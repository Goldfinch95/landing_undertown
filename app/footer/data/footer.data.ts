import type { FooterData } from "../types/footer.types";

export const FOOTER_DATA: FooterData = {
  brand: "Undertown.",
  tagline: "Vestite con lo que sos.",
  cta: {
    label: "Escribinos",
    href: "#escribinos",
  },
  columns: [
    {
      title: "Navegación",
      links: [
        { label: "Inicio", href: "/" },
        { label: "Drops", href: "#drops" },
        { label: "Lookbook", href: "#lookbook" },
        { label: "Quiénes somos", href: "#quienes-somos" },
      ],
    },
    {
      title: "Colecciones",
      links: [
        { label: "Fuerza Skate Co.", href: "#fuerza" },
        { label: "CAOS Wear", href: "#caos" },
        { label: "Ritual Denim", href: "#ritual" },
        { label: "Posta Collective", href: "#posta" },
      ],
    },
    {
      title: "Info",
      links: [
        { label: "Política de privacidad", href: "#" },
        { label: "Términos y condiciones", href: "#" },
        { label: "Devoluciones", href: "#" },
        { label: "Preguntas frecuentes", href: "#" },
      ],
    },
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com", icon: "fa-brands fa-instagram" },
    { label: "TikTok", href: "https://tiktok.com", icon: "fa-brands fa-tiktok" },
    { label: "Pinterest", href: "https://pinterest.com", icon: "fa-brands fa-pinterest" },
    { label: "Spotify", href: "https://spotify.com", icon: "fa-brands fa-spotify" },
  ],
  legal: [
    { label: "Política de privacidad", href: "#" },
    { label: "Términos y condiciones", href: "#" },
  ],
  copyright: "© 2025 undertown.® — Todos los derechos reservados.",
  developer: {
    text: "Desarrollado con",
    name: "UNDEVCODE",
    href: "https://undevcode.com",
  },
};