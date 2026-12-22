"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "@/components/theme-provider";
import { PROFILE } from "@/lib/profile";
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from "@/components/icons";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

function isActivePath(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(href));
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header className={`site-header${scrolled || menuOpen ? " is-scrolled" : ""}`}>
      <div className="site-header-inner">
        <Link href="/" className="brand" aria-label={`${PROFILE.name}, home`}>
          <span className="brand-avatar">
            <Image
              src={PROFILE.photo}
              alt=""
              width={40}
              height={40}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%" }}
              priority
            />
          </span>
          <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.3 }}>
            <span className="brand-name">{PROFILE.name}</span>
            <span className="brand-title">{PROFILE.shortTitle}</span>
          </span>
        </Link>

        <nav className="desktop-nav hidden sm:flex" aria-label="Main">
          {navItems.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link${active ? " active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden sm:flex" style={{ alignItems: "center", gap: "8px" }}>
          <ThemeToggle />
          <a href={PROFILE.cvPath} download="Patrick-Bahati-CV.pdf" className="btn btn-primary btn-sm">
            Download CV
          </a>
        </div>

        <div className="flex sm:hidden" style={{ alignItems: "center", gap: "8px" }}>
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((p) => !p)}
          >
            {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" className="mobile-nav sm:hidden" aria-label="Main">
          {navItems.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`mobile-nav-link${active ? " active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={PROFILE.cvPath}
            download="Patrick-Bahati-CV.pdf"
            onClick={() => setMenuOpen(false)}
            className="btn btn-primary"
            style={{ marginTop: "6px", justifyContent: "center" }}
          >
            Download CV
          </a>
        </nav>
      )}
    </header>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const isDark = mounted && theme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button type="button" onClick={toggleTheme} aria-label={label} title={label} className="icon-btn">
      {isDark ? <SunIcon size={17} /> : <MoonIcon size={17} />}
    </button>
  );
}
