import type { ProductData } from "../types/products.type";

export const PRODUCTS_DATA: ProductData = {
  eyebrow: "Nuestro trabajo",
  title: "Colabs.",
  titleAccent: ".",
  subtitle: "Diseño local, actitud sin filtro.",
  description:
    "Colaboramos con marcas que rompen el molde. Cada diseño es una historia distinta, construida desde las calles de Buenos Aires hacia el mundo.",
  cta: "Ver todos los diseños",
  drops: [
    {
      id: 1,
      brand: "Fuerza Skate Co.",
      tagline: "/Cuando la calle se convierte en pasarela.",
      description: "Colección cápsula de 12 piezas para el invierno urbano.",
      image:
        "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=800&q=85",
      tag: "Invierno 2025",
      href: "#fuerza",
    },
    {
      id: 2,
      brand: "CAOS Wear",
      tagline: "/Una marca que se niega a ser ordenada.",
      description: "Identidad visual y drop exclusivo de 8 piezas unisex.",
      image:
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=85",
      tag: "Por tiempo limitado",
      href: "#caos",
    },
    {
      id: 3,
      brand: "Ritual Denim",
      tagline: "/El denim como ritual cotidiano.",
      description: "Re-edición de clásicos con telas lavadas y parches únicos.",
      image:
        "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=85",
      tag: "Colección Permanente",
      href: "#ritual",
    },
    {
      id: 4,
      brand: "Posta Collective",
      tagline: "/Lo que se usa en el barrio, no en las vidriera.",
      description: "Streetwear sin pretensiones. 20 piezas, agotado en 48hs.",
      image:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=85",
      tag: "Agotado",
      href: "#posta",
    },
  ],
};