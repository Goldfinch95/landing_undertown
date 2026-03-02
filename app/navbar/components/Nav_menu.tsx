"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { MENU_ITEMS, CONTACT_INFO, FOOTER_LINKS } from "../data/navbar.data";
import type { NavMenuProps } from "../types/navbar.types";

export function NavMenu({ isOpen, onClose }: NavMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  // Stagger animation on each item when menu opens
  useEffect(() => {
    if (!menuRef.current) return;
    const items = menuRef.current.querySelectorAll<HTMLElement>(".menu-item");
    if (isOpen) {
      items.forEach((item, i) => {
        item.style.transitionDelay = `${i * 60 + 120}ms`;
        item.style.opacity = "1";
        item.style.transform = "translateY(0)";
      });
    } else {
      items.forEach((item) => {
        item.style.transitionDelay = "0ms";
        item.style.opacity = "0";
        item.style.transform = "translateY(40px)";
      });
    }
  }, [isOpen]);

  return (
    <div
      aria-hidden={!isOpen}
      className={`
        fixed inset-0 z-40 bg-white
        transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]
        ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
      `}
    >
    
      {/* Main nav items */}
      <nav
        ref={menuRef}
        className="absolute inset-0 flex flex-col items-center justify-center gap-1"
        aria-label="Main navigation"
      >
        {MENU_ITEMS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={onClose}
            className="
              menu-item group relative overflow-hidden
              text-[clamp(3rem,8vw,6.5rem)] font-bold leading-none tracking-tight
              text-neutral-900 hover:text-neutral-900
              transition-all duration-500
              opacity-0 translate-y-10
            "
            style={{ willChange: "transform, opacity" }}
          >
            <span
              className="
                block
                transition-transform duration-300 ease-[cubic-bezier(0.33,1,0.68,1)]
                group-hover:-translate-y-full
              "
            >
              {item.label}
            </span>
            {/* Clone that rises from below on hover */}
            <span
              aria-hidden="true"
              className="
                absolute inset-0 flex items-center justify-center
                translate-y-full
                transition-transform duration-300 ease-[cubic-bezier(0.33,1,0.68,1)]
                group-hover:translate-y-0
              "
            >
              {item.label}
            </span>
          </Link>
        ))}
      </nav>

      {/* Bottom bar */}
      <div
        className={`
          absolute bottom-0 left-0 right-0 px-6 pb-8
          flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4
          transition-all duration-500 delay-500
          ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
        `}
      >
        {/* Contact */}
        <div className="flex flex-col gap-1">
          <span className="text-sm text-neutral-500 font-light tracking-wide">
            {CONTACT_INFO.phone}
          </span>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="group relative flex items-center gap-2 text-lg font-medium text-neutral-900"
          >
            <span className="w-2 h-2 rounded-full bg-yellow-400 flex-shrink-0" />
            <span className="border-b border-neutral-900 pb-0.5 hover:text-neutral-600 transition-colors">
              {CONTACT_INFO.email}
            </span>
          </a>
        </div>

        {/* Legal links */}
        <div className="flex items-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs text-neutral-400 hover:text-neutral-700 transition-colors tracking-wide"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-xs text-neutral-400 tracking-wide">
          © {new Date().getFullYear()} Undertown.® Studio
        </p>
      </div>
    </div>
  );
}