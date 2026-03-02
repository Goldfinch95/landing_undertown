"use client";

import { useInView } from "../hooks/use_in_view";
import { BrandCard } from "./Brands_card";
import { BRANDS_DATA } from "../data/brands.data";

export function Brands() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const { eyebrow, subtitle, brands } = BRANDS_DATA;

  return (
    <section
      className="w-full bg-[#f0ede8] py-20 px-6"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div
          className="flex items-center justify-between mb-12 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-[#f5c518] flex items-center justify-center">
              <span className="text-black text-xs font-bold leading-none">+</span>
            </span>
            <span className="text-sm font-medium text-neutral-700 tracking-wide">
              {eyebrow}
            </span>
          </div>
          <span className="text-sm text-neutral-400 italic">
            {subtitle}
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {brands.map((brand, index) => (
            <BrandCard
              key={brand.id}
              brand={brand}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

      </div>
    </section>
  );
}