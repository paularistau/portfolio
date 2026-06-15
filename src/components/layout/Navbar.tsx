"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About",       href: "#about" },
  { label: "Experience",  href: "#experience" },
  { label: "Skills",      href: "#skills" },
  { label: "Projects",    href: "#projects" },
  { label: "Contact",     href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-surface-border/60 bg-surface/80 backdrop-blur-md">
      <nav className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-sm font-semibold tracking-wide text-ink hover:text-brand-300 transition-colors">
          paula<span className="text-brand-400">.</span>ristau
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="px-3 py-1.5 rounded-md text-sm text-ink-muted hover:text-ink hover:bg-surface-muted transition-all duration-150"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/dashboard"
            className="px-3 py-1.5 rounded-md text-sm text-brand-300 border border-brand-800/60 hover:border-brand-600 hover:bg-brand-950 transition-all duration-150"
          >
            Live Demo ↗
          </Link>
        </div>

        {/* Mobile burger */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-md text-ink-muted hover:text-ink hover:bg-surface-muted transition-all"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            {open ? (
              <path d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 111.414 1.414L11.414 10l4.293 4.293a1 1 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 01-1.414-1.414L8.586 10 4.293 5.707a1 1 010-1.414z" />
            ) : (
              <path fillRule="evenodd" d="M3 5a1 1 011-1h12a1 1 110 2H4a1 1 01-1-1zm0 5a1 1 011-1h12a1 1 110 2H4a1 1 01-1-1zm0 5a1 1 011-1h12a1 1 110 2H4a1 1 01-1-1z" clipRule="evenodd" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-surface-border bg-surface-card px-6 py-4 flex flex-col gap-2">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-2 text-sm text-ink-muted hover:text-ink transition-colors"
            >
              {l.label}
            </a>
          ))}
          <Link
            href="/dashboard"
            className="mt-2 py-2 text-sm text-brand-300 border-t border-surface-border"
            onClick={() => setOpen(false)}
          >
            Live Demo ↗
          </Link>
        </div>
      )}
    </header>
  );
}
