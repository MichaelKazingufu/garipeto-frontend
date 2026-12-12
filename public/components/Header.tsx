"use client";

import { useEffect, useState } from "react";
import Brand from "@/components/car-wash/Brand";

const links = [
  { href: "/#services", label: "Nos lavages" },
  { href: "/#how-it-works", label: "Comment ça marche" },
  { href: "/#engagement", label: "L’expérience" },
  { href: "/#pricing", label: "Les formules" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`gp-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="gp-wrap gp-header__inner">
        <Brand onClick={closeMenu} />

        <nav className="gp-nav" aria-label="Navigation principale">
          {links.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <button
          className="gp-menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="gp-mobile-nav"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            {open ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="gp-mobile-nav" id="gp-mobile-nav" aria-label="Navigation mobile">
          {links.map((link) => (
            <a href={link.href} key={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a className="gp-btn" href="/#download" onClick={closeMenu}>
            Commencer
          </a>
        </nav>
      )}
    </header>
  );
}
