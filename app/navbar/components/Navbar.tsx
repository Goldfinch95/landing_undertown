"use client";

import Link from "next/link";
import { useNavbar } from "../hooks/use_navbar";
import { NavMenu } from "./Nav_menu";
import { NAV_ITEMS } from "../data/navbar.data";
import type { NavbarProps } from "../types/navbar.types";

export function Navbar({ className = "" }: NavbarProps) {
  const { isMenuOpen, isScrolled, toggleMenu, closeMenu } = useNavbar();

  return (
    <>
      <header
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-300
          ${isScrolled && !isMenuOpen ? "bg-white/95 backdrop-blur-sm shadow-[0_1px_0_0_rgba(0,0,0,0.08)]" : "bg-white"}
          ${className}
        `}
      >
        <nav
          className="flex items-center justify-between px-6 h-14 max-w-[1600px] mx-auto"
          aria-label="Primary navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="text-base font-bold tracking-tight text-neutral-900 z-50 relative hover:opacity-70 transition-opacity"
            onClick={closeMenu}
          >
            Undertown<span className="text-neutral-900">.</span>
          </Link>

          {/* Desktop nav links — evenly spaced in center */}
          <ul className="hidden md:flex items-center absolute left-1/2 -translate-x-1/2 gap-16">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="
                    group relative text-sm font-normal text-neutral-700
                    hover:text-neutral-900 transition-colors duration-200
                    tracking-wide
                  "
                >
                  {item.label}
                  <span
                    className="
                      absolute -bottom-0.5 left-0 w-0 h-px bg-neutral-900
                      transition-all duration-300 group-hover:w-full
                    "
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Hamburger button */}
          <button
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="relative z-50 flex flex-col justify-center items-end gap-[5px] w-8 h-8 group"
          >
            {/* Top bar */}
            <span
              className={`
                block h-px bg-neutral-900 origin-center
                transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]
                ${isMenuOpen
                  ? "w-6 rotate-45 translate-y-[4.5px]"
                  : "w-6 group-hover:w-5"
                }
              `}
            />
            {/* Bottom bar — shorter by default, same length when open */}
            <span
              className={`
                block h-px bg-neutral-900 origin-center
                transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]
                ${isMenuOpen
                  ? "w-6 -rotate-45 -translate-y-[4.5px]"
                  : "w-4 group-hover:w-6"
                }
              `}
            />
          </button>
        </nav>
      </header>

      {/* Fullscreen menu overlay */}
      <NavMenu isOpen={isMenuOpen} onClose={closeMenu} items={NAV_ITEMS} />
    </>
  );
}