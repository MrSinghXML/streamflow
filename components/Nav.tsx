"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { CurrencyToggle, Wordmark } from "./primitives";

const LINKS = [
  { href: "#simulator", label: "Impact simulator" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#sample-audit", label: "Sample audit" },
  { href: "#use-cases", label: "Use cases" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 bg-paper/95 backdrop-blur-[2px] transition-[border-color] duration-200 border-b ${scrolled || open ? "border-rule" : "border-transparent"}`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:bg-white focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a href="#top" aria-label="StreamFlow home" className="shrink-0">
          <Wordmark />
        </a>
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[.9375rem] text-ink-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors duration-150 hover:text-ink">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <CurrencyToggle compact />
          <a href="#book" className="btn btn-primary hidden h-9 sm:inline-flex text-[.875rem]">Book workflow audit</a>
          <button
            className="inline-flex size-9 items-center justify-center rounded-[4px] border border-rule bg-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-rule lg:hidden">
          <ul className="wrap flex flex-col py-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-[1rem] text-ink">{l.label}</a>
              </li>
            ))}
            <li className="pb-3 pt-2 sm:hidden">
              <a href="#book" onClick={() => setOpen(false)} className="btn btn-primary w-full">Book workflow audit</a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
