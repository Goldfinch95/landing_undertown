import type { ProductData } from "../types/products.type";

export const PRODUCTS_DATA: ProductData = {
  eyebrow: "Nuestro trabajo",
  title: "Nuestros tatuadores",
  titleAccent: ".",
  subtitle: "Diseño local, actitud sin filtro.",
  description:
    "Colaboramos con tatuadores que transforman ideas en arte sobre piel. Cada diseño es único y refleja tu estilo.",
  cta: "Ver todos los tatuajes",
  drops: [
    {
      id: 1,
      brand: "Lucas Rivera",
      tagline: "/ Especialidad: mangas realistas",
      description: "Mangas realistas y coloridas",
      image:
        "/Tattos/Tatto_two.jpg",
      tag: "Mangas",
      href: "#fuerza",
    },
    {
      id: 2,
      brand: "Valentina Soto",
      tagline: "/ Especialidad: minimalista y floral",
      description: "Diseños minimalistas y florales, creados para reflejar tu estilo único.",
      image:
        "/Tattos/Tatto.jpg",
      tag: "Minimalista y Floral",
      href: "#caos",
    },
    {
      id: 3,
      brand: "Mateo Cruz",
      tagline: "/ Especialidad: neo-tradicional y colorido",
      description: "Tatuajes neo-tradicionales, vibrantes y llenos de detalle.",
      image:
        "/Tattos/Tatto_four.jpg",
      tag: "Neo Tradicional",
      href: "#ritual",
    },
    {
      id: 4,
      brand: "Camila Rojas",
      tagline: "/ Especialidad: mandalas y diseños ornamentales",
      description: "Cada tatuaje combina técnica, simetría y estilo personal",
      image:
        "/Tattos/Tatto_five.jpg",
      tag: "Mandalas",
      href: "#posta",
    },
  ],
};