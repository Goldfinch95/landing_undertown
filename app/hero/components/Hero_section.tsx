"use client";

import { HeroCTA } from "./HeroCTA";
import { HeroMarquee } from "./Hero_Marquee";
import { HERO_DATA, MARQUEE_IMAGES } from "../data/hero.data";

export function Hero() {
  const { eyebrow, headline, subtitle, cta } = HERO_DATA;

  return (
    <section
      className="
        relative min-h-screen w-full
        bg-[#0d0d0d]
        flex flex-col
        pt-14 pb-0
        overflow-hidden
      "
    >
      {/* Floating circle — left side accent */}
      

      {/* ─── Main content ─── */}
      <div
        className="
          flex-1 flex flex-col items-center justify-center
          text-center px-6 pt-16 pb-16
          gap-6
        "
      >
        {/* Eyebrow */}
        <p
          className="
            text-[0.65rem] font-medium tracking-[0.2em] uppercase
            text-neutral-400
            animate-fade-up
          "
          style={{ animationDelay: "100ms" }}
        >
          {eyebrow}
        </p>

        {/* Headline */}
        <h1
          className="
            text-white font-bold leading-[0.95]
            text-[clamp(3.5rem,9vw,8rem)]
            tracking-tight
            animate-fade-up
          "
          style={{ animationDelay: "200ms" }}
        >
          {headline.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <p
          className="
            text-neutral-400 font-light
            text-base sm:text-lg
            max-w-md leading-relaxed
            animate-fade-up
          "
          style={{ animationDelay: "350ms" }}
        >
          {subtitle}
        </p>

        {/* CTA */}
        <div
          className="animate-fade-up"
          style={{ animationDelay: "500ms" }}
        >
          <HeroCTA label={cta.label} href={cta.href} />
        </div>
      </div>

      {/* ─── Marquee strip ─── */}
      <div
        className="
          w-full pb-8 px-4
          animate-fade-up
        "
        style={{ animationDelay: "650ms" }}
      >
        <HeroMarquee images={MARQUEE_IMAGES} />
      </div>
    </section>
  );
}