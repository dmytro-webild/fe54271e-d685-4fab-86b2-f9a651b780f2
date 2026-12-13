"use client";

import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X, Wrench } from "lucide-react";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Spray Shop & Services", href: "/services" },
  { name: "Directions & Contact", href: "/contact" },
  { name: "About Us", href: "/about" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-[#0d1117]/90 backdrop-blur-md border-b border-[#21252b]">
      <div className="w-[var(--container)] mx-auto flex items-center justify-between h-20 px-2 sm:px-4">
        {/* Brand Logo & Name */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded bg-amber-500/10 border border-amber-500/40 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-black transition-all">
            <Wrench className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl uppercase tracking-wider text-foreground group-hover:text-amber-400 transition-colors">
              Major Queens
            </span>
            <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase -mt-1">
              Body & Fender Corp • Flatbush, BK
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.name}
                to={link.href}
                className={`text-sm font-semibold tracking-wide transition-colors ${
                  isActive
                    ? "text-amber-400 border-b-2 border-amber-400 pb-0.5"
                    : "text-neutral-300 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Call Now Desktop CTA Button */}
        <div className="hidden lg:flex items-center">
          <a
            href="tel:+17186939913"
            className="px-5 py-2.5 rounded font-extrabold text-xs uppercase tracking-wider bg-amber-500 hover:bg-amber-400 text-black shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_25px_rgba(212,175,55,0.6)] active:scale-95 transition-all flex items-center gap-2"
          >
            <Phone className="w-4 h-4 fill-current" />
            <span>Call Now: (718) 693-9913</span>
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-neutral-300 hover:text-amber-400 focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Slide-down Overlay Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0d1117] border-b border-neutral-800 px-4 pt-4 pb-6 space-y-4">
          <nav className="flex flex-col space-y-3">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-bold py-2 border-b border-neutral-800/60 ${
                    isActive ? "text-amber-400 pl-2 border-l-2 border-amber-400" : "text-neutral-200"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="pt-2">
            <a
              href="tel:+17186939913"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded font-extrabold text-sm uppercase tracking-wider bg-amber-500 text-black flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(212,175,55,0.4)]"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>Call Now: (718) 693-9913</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
