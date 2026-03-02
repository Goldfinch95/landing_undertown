"use client";

import type { Brand } from "../types/brands.types";

interface BrandCardProps {
  brand: Brand;
  index: number;
  isInView: boolean;
}

export function BrandCard({ brand, index, isInView }: BrandCardProps) {
  return (
    <div
      className="
        relative flex items-center justify-center
        bg-white rounded-2xl
        px-8 py-10
        transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]
        hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)]
        hover:-translate-y-1
        group
      "
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(28px)",
        transitionDelay: `${index * 80}ms`,
      }}
    >
      {/* Logo */}
      <div
        className="
          text-neutral-800
          transition-opacity duration-300
          group-hover:opacity-60
        "
        dangerouslySetInnerHTML={{ __html: brand.svg }}
        aria-label={brand.name}
        role="img"
      />
    </div>
  );
}