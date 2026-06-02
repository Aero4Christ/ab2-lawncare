import Image from "next/image";
import { Phone, Mail } from "lucide-react";
import { business, services } from "@/lib/content";
import { FacebookIcon } from "./Icons";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Our Work" },
  { href: "#reviews", label: "Reviews" },
  { href: "#about", label: "Our Story" },
  { href: "#contact", label: "Free Estimate" },
];

export default function Footer() {
  return (
    <footer className="bg-forest text-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <span className="inline-block rounded-2xl bg-cream p-2.5 shadow-soft">
              <Image
                src="/brand/logo.png"
                alt={`${business.name} logo`}
                width={160}
                height={107}
                className="h-12 w-auto"
              />
            </span>
            <p className="mt-5 max-w-sm text-cream/80">
              Faith-driven, family-owned lawn care and landscaping in{" "}
              {business.city}, {business.state}. Built by twin brothers Anthony
              and Andrei Basilio.
            </p>
            <p className="mt-4 font-display text-base font-semibold text-gold-soft">
              {business.tagline}
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wide text-cream/90">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-cream/80 transition-colors hover:text-gold-soft">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wide text-cream/90">
              Get In Touch
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={business.phoneHref} className="flex items-center gap-2.5 text-sm text-cream/85 hover:text-gold-soft">
                  <Phone className="h-4 w-4 text-fresh" /> {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={business.emailHref} className="flex items-center gap-2.5 break-all text-sm text-cream/85 hover:text-gold-soft">
                  <Mail className="h-4 w-4 shrink-0 text-fresh" /> {business.email}
                </a>
              </li>
              <li>
                <a
                  href={business.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-cream/85 hover:text-gold-soft"
                >
                  <FacebookIcon className="h-4 w-4 text-fresh" /> Facebook
                </a>
              </li>
            </ul>
            <a
              href="#contact"
              className="mt-5 inline-block rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-ink"
            >
              Free Estimate
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-cream/80 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-2">
            {services.map((s) => s.title).join(" · ")}
          </p>
        </div>
      </div>
    </footer>
  );
}
