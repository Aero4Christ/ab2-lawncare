"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { reviews, business, type Review } from "@/lib/content";
import { Stars, SectionHeading } from "./ui";

function avatarColor(name: string) {
  const colors = ["#2e7d32", "#1b4332", "#c19929", "#4a4a4a", "#66bb6a", "#143618"];
  let h = 0;
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return colors[Math.abs(h) % colors.length];
}

function Card({ r }: { r: Review }) {
  return (
    <article className="flex w-[300px] shrink-0 snap-start flex-col rounded-3xl border border-deep/8 bg-white p-6 shadow-soft sm:w-[360px]">
      <div className="flex items-center justify-between">
        <Stars size={16} />
        <Quote className="h-7 w-7 text-mint" fill="currentColor" strokeWidth={0} />
      </div>
      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-deep/85">
        &ldquo;{r.text}&rdquo;
      </p>
      <div className="mt-6 flex items-center gap-3 border-t border-deep/8 pt-4">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-cream"
          style={{ backgroundColor: avatarColor(r.name) }}
        >
          {r.name.charAt(0)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-deep">{r.name}</p>
          <p className="text-xs text-stone">
            {r.localGuide ? "Local Guide · " : ""}
            {r.when}
          </p>
        </div>
        <svg className="ml-auto h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-label="Google review">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
          <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38Z" />
        </svg>
      </div>
    </article>
  );
}

export default function Reviews() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: -1 | 1) => {
    track.current?.scrollBy({ left: dir * 380, behavior: "smooth" });
  };

  return (
    <section id="reviews" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Neighbors Trust Us"
            title="Rated 5.0 across the board"
            intro="Don't take our word for it — here's what Wichita Falls homeowners say after the brothers show up."
          />
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-white px-5 py-3 text-center shadow-soft ring-1 ring-deep/8">
              <div className="flex items-center gap-2">
                <span className="font-display text-3xl font-extrabold text-deep">5.0</span>
                <Stars size={16} />
              </div>
              <p className="mt-0.5 text-xs font-medium text-stone">12+ verified reviews</p>
            </div>
            <div className="hidden gap-2 sm:flex">
              <button
                onClick={() => scroll(-1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-deep/15 text-deep transition-colors hover:bg-deep hover:text-cream"
                aria-label="Previous reviews"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => scroll(1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-deep/15 text-deep transition-colors hover:bg-deep hover:text-cream"
                aria-label="More reviews"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={track}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {reviews.map((r) => (
            <Card key={r.name} r={r} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={business.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-deep/15 bg-white px-6 py-3 text-sm font-bold text-deep shadow-soft transition-colors hover:border-creation/40"
          >
            Read all reviews on Google
            <ChevronRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
