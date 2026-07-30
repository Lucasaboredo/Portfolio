"use client";

import { GitFork, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

const navItems = [
  { label: "Proyectos", href: "#proyectos" },
  { label: "Formación", href: "#formacion" },
  { label: "Contacto", href: profile.whatsapp, external: true },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="site-container header-inner">
        <a href="#inicio" className="brand-link" aria-label="Ir al inicio">
          <span className="brand-full">Luca Saboredo</span>
          <span className="brand-short">LS</span>
        </a>

        <nav aria-label="Navegación principal" className="desktop-nav">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target={"external" in item ? "_blank" : undefined}
              rel={"external" in item ? "noopener noreferrer" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="github-nav"
        >
          <GitFork aria-hidden="true" size={18} strokeWidth={1.8} />
          <span>GitHub</span>
        </a>

        <button
          type="button"
          className="menu-button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span>Menú</span>
          {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </div>

      <div id="mobile-navigation" className={`mobile-menu ${menuOpen ? "is-open" : ""}`}>
        <nav aria-label="Navegación móvil" className="site-container">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target={"external" in item ? "_blank" : undefined}
              rel={"external" in item ? "noopener noreferrer" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            GitHub <GitFork aria-hidden="true" size={18} />
          </a>
        </nav>
      </div>
    </header>
  );
}
