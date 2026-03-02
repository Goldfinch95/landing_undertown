"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "../types/products.type";

interface DropCardProps {
  drop: Product;
  index: number;
  isInView: boolean;
}

export function ProductCard({ drop, index, isInView }: DropCardProps) {
  return (
    <div
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(36px)",
        transition: `opacity 0.8s cubic-bezier(0.25,1,0.5,1) ${index * 120}ms, transform 0.8s cubic-bezier(0.25,1,0.5,1) ${index * 120}ms`,
      }}
    >
      {/* Card header row */}
      <div className="flex items-baseline justify-between mb-2 px-1">
        <div className="flex items-baseline gap-3">
          <span className="text-sm font-semibold text-neutral-900 tracking-tight">
            {drop.brand}
          </span>
          <span className="text-xs text-neutral-400 italic hidden sm:inline">
            {drop.tagline}
          </span>
        </div>
        <span className="text-neutral-300 text-sm select-none">+</span>
      </div>

      {/* Image with blur hover */}
      <Link href={drop.href} className="group block relative overflow-hidden rounded-2xl aspect-[4/3]">
        {/* The image — blurs on hover */}
        <Image
          src={drop.image}
          alt={drop.brand}
          fill
          className="
            object-cover
            transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]
            group-hover:scale-105
            group-hover:blur-[3px]
            group-hover:brightness-75
          "
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        {/* Hover overlay text — always sharp */}
        <div
          className="
            absolute inset-0 flex flex-col items-center justify-center
            opacity-0 group-hover:opacity-100
            transition-opacity duration-400
            z-10
            gap-3
          "
        >
          <span className="text-white font-bold text-2xl sm:text-3xl tracking-tight text-center px-6 leading-tight drop-shadow-lg">
            {drop.brand}
          </span>
          <span className="text-white/80 text-sm text-center px-8 leading-snug">
            {drop.description}
          </span>
          <span
            className="
              mt-2 px-5 py-2 rounded-full
              bg-[#f5c518] text-black text-xs font-semibold
              tracking-wide
            "
          >
            Ver drop →
          </span>
        </div>

        {/* Tag badge */}
        <span
          className="
            absolute top-3 left-3 z-10
            px-3 py-1 rounded-full
            bg-black/60 backdrop-blur-sm
            text-white text-[10px] font-medium tracking-widest uppercase
          "
        >
          {drop.tag}
        </span>
      </Link>
    </div>
  );
}