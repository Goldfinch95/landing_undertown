import Image from "next/image";
import { Navbar } from "./navbar/components/Navbar";
import { Hero } from "./hero/components/Hero_section";
import { BrandCard } from "./brands/components/Brands_card";
import { Brands } from "./brands/components/Brands_section";
import { Products } from "./products/components/Products_section";
import { Footer } from "./footer/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      {/*<Brands />*/}
      <Products />
      <Footer />
    </main>
  );
}
