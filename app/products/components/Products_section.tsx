"use client";

import Link from "next/link";
import { useInView } from "../../brands/hooks/use_in_view"; // reutilizamos el hook
import { ProductCard } from "./Products_card";
import { PRODUCTS_DATA } from "../data/products.data";

export function Products() {
  const { ref, isInView } = useInView({ threshold: 0.05 });
  const { eyebrow, title, subtitle, description, cta, drops } = PRODUCTS_DATA;

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="w-full bg-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* ── Eyebrow ── */}
        <div
          className="flex items-center gap-2 mb-10"
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <span className="w-5 h-5 rounded-full bg-[#f5c518] flex items-center justify-center text-black text-xs font-bold leading-none">
            +
          </span>
          <span className="text-sm font-medium text-neutral-600 tracking-wide">
            {eyebrow}
          </span>
        </div>

        {/* ── Header: title center, description right ── */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 items-end"
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.7s 80ms ease, transform 0.7s 80ms ease",
          }}
        >
          <div className="md:col-span-2 text-center md:text-left">
            <h2 className="text-[clamp(4rem,10vw,7rem)] font-bold leading-none tracking-tight text-neutral-900">
              {title}
              <span className="text-[#f5c518]">{PRODUCTS_DATA.titleAccent}</span>
            </h2>
            <p className="text-neutral-400 text-base mt-2">{subtitle}</p>
          </div>
          <p className="text-neutral-500 text-sm leading-relaxed text-left md:text-right">
            {description}
          </p>
        </div>

        {/* ── Grid 2x2 ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14">
          {drops.map((drop, index) => (
            <ProductCard
              key={drop.id}
              drop={drop}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* ── CTA ── */}
        <div
          className="flex justify-center"
          style={{
            opacity: isInView ? 1 : 0,
            transition: "opacity 0.7s 600ms ease",
          }}
        >
          <Link
            href="#drops"
            className="
              group relative text-sm font-semibold text-neutral-800
              border-b border-neutral-800 pb-0.5
              hover:text-[#b89000] hover:border-[#b89000]
              transition-colors duration-300
            "
          >
            {cta}
            <span className="ml-1 inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
}