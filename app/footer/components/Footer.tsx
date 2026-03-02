"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faTiktok,
  faPinterest,
  faSpotify,
} from "@fortawesome/free-brands-svg-icons";
import { FOOTER_DATA } from "../data/footer.data";

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: faInstagram,
    hoverColor: "#e1306c",
  },
  {
    label: "TikTok",
    href: "https://tiktok.com",
    icon: faTiktok,
    hoverColor: "#ffffff",
  },
  {
    label: "Pinterest",
    href: "https://pinterest.com",
    icon: faPinterest,
    hoverColor: "#e60023",
  },
  {
    label: "Spotify",
    href: "https://spotify.com",
    icon: faSpotify,
    hoverColor: "#1db954",
  },
];

export function Footer() {
  const { brand, tagline, cta, columns, copyright, developer } = FOOTER_DATA;

  return (
    <footer className="bg-[#0d0d0d] text-white">

      {/* ── TOP BAND: Big CTA ── */}
      <div className="border-b border-white/10 px-6 py-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-neutral-500 mb-3">
              ¿Querés colaborar?
            </p>
            <h2 className="text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-none tracking-tight text-white">
              Hablemos<span className="text-[#f5c518]">.</span>
            </h2>
          </div>
          <Link
            href={cta.href}
            className="
              group inline-flex items-center gap-3
              border border-white/20 hover:border-[#f5c518]
              text-white hover:text-[#f5c518]
              px-8 py-4 rounded-full
              transition-all duration-300
              text-sm font-medium tracking-wide
            "
          >
            {cta.label}
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>

      {/* ── WATERMARK ── */}
      <div className="px-6 overflow-hidden leading-none select-none pointer-events-none" aria-hidden="true">
        <span className="block font-bold tracking-[-0.06em] text-white/[0.03] whitespace-nowrap"
          style={{ fontSize: "clamp(5rem, 18vw, 14rem)" }}>
          Undertown.
        </span>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="px-6 pt-4 pb-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12">

          {/* Brand column */}
          <div className="md:col-span-2 flex flex-col gap-6">
            <div>
              <p className="text-3xl font-bold tracking-tight text-white">{brand}</p>
              <p className="text-neutral-500 text-sm mt-2">{tagline}</p>
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-xs text-neutral-600 uppercase tracking-widest mb-1">Contacto</p>
              <a
                href="mailto:hola@crudostudio.com.ar"
                className="text-sm text-neutral-400 hover:text-[#f5c518] transition-colors duration-200 flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518]" />
                hola@crudostudio.com.ar
              </a>
              <p className="text-sm text-neutral-600 pl-3.5">+54 11 5823 4490</p>
            </div>

            {/* Social circles with Font Awesome icons */}
            <div className="flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="
                    group w-11 h-11 rounded-full
                    border border-white/10
                    flex items-center justify-center
                    text-[#666] text-base
                    transition-all duration-250
                    hover:-translate-y-1
                  "
                  style={{
                    ["--hover-color" as string]: s.hoverColor,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = s.hoverColor;
                    (e.currentTarget as HTMLElement).style.borderColor = s.hoverColor;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "#666";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                  }}
                >
                  <FontAwesomeIcon icon={s.icon} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <p className="text-xs font-semibold text-neutral-600 uppercase tracking-widest">
                {col.title}
              </p>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-neutral-500 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div className="border-t border-white/10 px-6 py-5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-neutral-600">{copyright}</p>
          <p className="text-xs text-neutral-600">Buenos Aires, Argentina</p>
        </div>
      </div>

      {/* ── SUBFOOTER ── */}
      <div className="bg-black/40 border-t border-white/5 px-6 py-4">
        <p className="text-center text-xs text-neutral-600 tracking-wide">
          {developer.text}{" "}
          <span className="text-[#f5c518]">♥</span>{" "}
          por el equipo de{" "}
          <a
            href={developer.href}
            target="_blank"
            rel="noopener noreferrer"
            className="
              relative font-semibold text-neutral-600
              hover:text-[#f5c518] transition-colors duration-300
              after:absolute after:bottom-0 after:left-0
              after:h-px after:w-0 after:bg-[#f5c518]
              hover:after:w-full after:transition-all after:duration-300
            "
          >
            {developer.name}
          </a>
        </p>
      </div>

    </footer>
  );
}