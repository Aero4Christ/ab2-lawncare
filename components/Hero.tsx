import Image from "next/image";
import { Phone, ArrowRight, BadgeCheck } from "lucide-react";
import { business } from "@/lib/content";
import { Stars } from "./ui";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-forest text-cream"
    >
      {/* Ambient glows + texture */}
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-70" />
      <div className="pointer-events-none absolute -left-40 top-10 h-[460px] w-[460px] rounded-full bg-creation/30 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-gold/15 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-32 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-28 lg:pt-40">
        {/* Copy */}
        <div className="reveal">
          <div className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-cream">
            <BadgeCheck className="h-4 w-4 text-fresh" />
            Wichita Falls, TX · Fast &amp; Friendly Landscaping
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Faithfully Caring
            <br />
            for <span className="text-gold-soft">God&apos;s Creation.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/90">
            Professional lawn care and landscaping built on faith, hard work, and
            a standard we&apos;d be proud to put our name on, because we do.
            Dependable service for homes, businesses, and churches across
            North Texas.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 text-base font-bold text-ink shadow-card transition-transform hover:scale-[1.03] active:scale-95"
            >
              Get a Free Estimate
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={business.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/25 px-7 py-4 text-base font-bold text-cream transition-colors hover:bg-white/5"
            >
              <Phone className="h-5 w-5" strokeWidth={2.5} />
              {business.phoneDisplay}
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="flex items-center gap-2">
              <Stars size={18} />
              <span className="text-sm font-semibold text-cream">
                5.0 on Google
              </span>
            </div>
            <span className="hidden h-4 w-px bg-cream/20 sm:block" />
            <span className="text-sm font-medium text-cream/85">
              Free estimates on any yard service
            </span>
          </div>
        </div>

        {/* Image stack */}
        <div className="reveal relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-card ring-1 ring-white/10">
            <video
              className="absolute inset-0 h-full w-full object-cover"
              poster="/videos/edging2.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="AB² crew trimming a lawn"
            >
              <source src="/videos/edging2.webm" type="video/webm" />
              <source src="/videos/edging2.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-forest/50 via-transparent to-transparent" />
          </div>

          {/* Owner badge card */}
          <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-cream p-3 pr-5 shadow-card sm:-left-8">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
              <Image
                src="/owners/shirt.jpg"
                alt="AB² team member in branded work shirt"
                fill
                sizes="64px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-creation">
                Family Owned &amp; Operated
              </p>
              <p className="text-sm font-bold text-deep">Anthony &amp; Andrei Basilio</p>
            </div>
          </div>

          {/* Floating rating chip */}
          <div className="absolute -right-3 -top-3 rounded-2xl bg-gold px-4 py-3 text-center shadow-card sm:-right-6">
            <p className="font-display text-2xl font-extrabold leading-none text-ink">5.0</p>
            <Stars size={11} className="mt-1" />
          </div>
        </div>
      </div>

      {/* bottom curve into next section */}
      <div className="relative h-10 sm:h-16">
        <svg
          className="absolute bottom-0 h-full w-full text-cream"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            fill="currentColor"
            d="M0,80 L0,40 C240,75 480,75 720,50 C960,25 1200,25 1440,55 L1440,80 Z"
          />
        </svg>
      </div>
    </section>
  );
}
