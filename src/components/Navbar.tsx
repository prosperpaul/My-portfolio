"use client";

import { useState } from "react";

import { navItems, profile } from "@/data/portfolio";
import { NavLinks } from "@/components/ui";

const navClass = "h-[17vh] items-center justify-around";
const logoClass = "cursor-default text-2xl sm:text-[2rem]";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header>
      {/* Desktop: 1200px and up */}
      <nav className={`hidden xl:flex ${navClass}`}>
        <div className={logoClass}>{profile.name}</div>
        <NavLinks />
      </nav>

      {/* Mobile / tablet: hamburger menu */}
      <nav className={`flex xl:hidden ${navClass}`}>
        <div className={logoClass}>{profile.name}</div>
        <div className="relative inline-block">
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-6 w-[30px] cursor-pointer flex-col justify-between"
          >
            <span
              className={`h-0.5 w-full bg-black transition-all duration-300 ${menuOpen ? "translate-y-[11px] rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-full bg-black transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-full bg-black transition-all duration-300 ${menuOpen ? "-translate-y-[11px] -rotate-45" : ""}`}
            />
          </button>
          <ul
            id="mobile-menu"
            className={`absolute right-0 top-full z-10 w-fit list-none overflow-hidden bg-white transition-all duration-300 ${menuOpen ? "max-h-[300px]" : "max-h-0"}`}
          >
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  tabIndex={menuOpen ? 0 : -1}
                  className="block p-2.5 text-center text-2xl text-black no-underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
