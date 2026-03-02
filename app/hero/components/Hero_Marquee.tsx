"use client";

import Image from "next/image";
import type { HeroMarqueeProps } from "../types/hero.types";

/**
 * Agrega esto a tu globals.css:
 *
 * @keyframes marquee {
 *   from { transform: translateX(0); }
 *   to   { transform: translateX(-50%); }
 * }
 * .marquee-track {
 *   animation: marquee 20s linear infinite;
 *   will-change: transform;
 * }
 * .marquee-track:has(.marquee-item:hover) {
 *   animation-play-state: paused;
 * }
 */

export function HeroMarquee({ images }: HeroMarqueeProps) {
  const doubled = [...images, ...images];

  return (
    <div className="w-full overflow-hidden pb-8">
      <div className="marquee-track flex gap-3 w-max">
        {doubled.map((img, index) => (
          <div
            key={`${img.id}-${index}`}
            className="
              marquee-item
              relative flex-shrink-0
              w-[280px] h-[180px]
              rounded-xl overflow-hidden
              group cursor-pointer
            "
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="
                object-cover
                transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]
                group-hover:scale-105
              "
              sizes="280px"
            />
            <div
              className="
                absolute inset-0 bg-black/0
                group-hover:bg-black/10
                transition-colors duration-300
              "
            />
          </div>
        ))}
      </div>
    </div>
  );
}