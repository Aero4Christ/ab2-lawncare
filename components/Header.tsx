"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { business } from "@/lib/content";
import clsx from "clsx";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Our Work" },
  { href: "#reviews", label: "Reviews" },
  { href: "#about", label: "Our Story" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-cream/95 backdrop-blur shadow-[0_2px_20px_-8px_rgba(15,28,17,0.3)]"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-3" aria-label={business.name}>
            <span className="rounded-xl bg-cream p-1.5 shadow-soft ring-1 ring-black/5">
              <Image
                src="/brand/logo.png"
                alt={`${business.name} logo`}
                width={132}
                height={88}
                priority
                className="h-9 w-auto"
              />
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={clsx(
                  "text-sm font-semibold transition-colors",
                  scrolled
                    ? "text-deep hover:text-creation"
                    : "text-cream/90 hover:text-white"
                )}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={business.phoneHref}
              className={clsx(
                "hidden items-center gap-2 text-sm font-bold sm:flex",
                scrolled ? "text-deep" : "text-cream"
              )}
            >
              <Phone className="h-4 w-4" strokeWidth={2.5} />
              {business.phoneDisplay}
            </a>
            <a
              href="#contact"
              className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-ink shadow-soft transition-transform hover:scale-[1.03] active:scale-95 sm:inline-block"
            >
              Free Estimate
            </a>
            <button
              onClick={() => setOpen(true)}
              className={clsx(
                "rounded-lg p-2 lg:hidden",
                scrolled ? "text-deep" : "text-cream"
              )}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={clsx(
          "fixed inset-0 z-[60] overflow-hidden lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <div
          className={clsx(
            "absolute inset-0 bg-ink/60 transition-opacity",
            open ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setOpen(false)}
        />
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={clsx(
            "absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-forest text-cream transition-transform duration-300",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between px-6 py-5">
            <span className="rounded-xl bg-cream p-1.5">
              <Image src="/brand/logo.png" alt="" width={120} height={80} className="h-8 w-auto" />
            </span>
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-2">
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3.5 text-lg font-semibold text-cream/90 transition-colors hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto space-y-3 px-6 pb-8">
            <a
              href={business.phoneHref}
              className="flex items-center justify-center gap-2 rounded-full border border-cream/30 px-5 py-3.5 font-bold"
            >
              <Phone className="h-4 w-4" /> {business.phoneDisplay}
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="block rounded-full bg-gold px-5 py-3.5 text-center font-bold text-ink"
            >
              Get a Free Estimate
            </a>
          </div>
        </div>
      </div>

      {/* Mobile sticky call bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-black/5 bg-cream/95 backdrop-blur sm:hidden">
        <a
          href={business.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 py-3.5 font-bold text-deep"
        >
          <Phone className="h-4 w-4" strokeWidth={2.5} /> Call
        </a>
        <a
          href="#contact"
          className="flex flex-1 items-center justify-center bg-gold py-3.5 font-bold text-ink"
        >
          Free Estimate
        </a>
      </div>
    </>
  );
}
