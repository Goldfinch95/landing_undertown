"use client";

import Link from "next/link";
import type { HeroCTAProps } from "../types/hero.types";

export function HeroCTA({ label, href }: HeroCTAProps) {
  return (
    <Link
      href={href}
      className="
        group relative inline-flex items-center gap-3
        bg-[#f5c518] hover:bg-white
        text-black
        px-8 py-4 rounded-full
        overflow-hidden
        transition-colors duration-400 ease-[cubic-bezier(0.76,0,0.24,1)]
      "
    >
      {/* Dot indicator */}
      

      {/* Text with slide-up animation */}
      <span className="relative overflow-hidden flex items-center h-5">
        {/* Original text */}
        <span
          className="
            block font-medium text-sm tracking-wide
            transition-transform duration-300 ease-[cubic-bezier(0.33,1,0.68,1)]
            group-hover:-translate-y-full
          "
        >
          {label}
        </span>
        {/* Clone rises from below */}
        <span
          aria-hidden="true"
          className="
            absolute inset-0 flex items-center
            font-medium text-sm tracking-wide
            translate-y-full
            transition-transform duration-300 ease-[cubic-bezier(0.33,1,0.68,1)]
            group-hover:translate-y-0
          "
        >
          {label}
        </span>
      </span>
    </Link>
  );
}