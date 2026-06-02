import Image from "next/image";
import { coreValues, business } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-deep py-20 text-cream sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-50" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-creation/25 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        {/* Photos */}
        <div className="order-2 lg:order-1">
          <div className="relative mx-auto max-w-md">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-card ring-1 ring-white/10">
              <Image
                src="/owners/owners-chapel.jpg"
                alt="Anthony and Andrei Basilio, founders of AB² Lawncare & Landscape"
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 w-40 overflow-hidden rounded-2xl shadow-card ring-4 ring-deep sm:-right-8 sm:w-48">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/owners/owners-formal.jpg"
                  alt="The Basilio twin brothers"
                  fill
                  sizes="200px"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="absolute -left-4 -top-4 rounded-2xl bg-gold px-5 py-4 text-center shadow-card sm:-left-6">
              <p className="font-display text-3xl font-extrabold leading-none text-ink">AB²</p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-wide text-ink/80">
                Squared
              </p>
            </div>
          </div>
        </div>

        {/* Story */}
        <div className="order-1 lg:order-2">
          <p className="eyebrow text-gold-soft">Meet The Brothers</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] text-balance sm:text-4xl">
            Two brothers. Same initials.
            <br />
            One standard of excellence.
          </h2>

          <div className="mt-6 space-y-4 text-cream/75">
            <p>
              AB² was founded by twin brothers{" "}
              <span className="font-semibold text-cream">Anthony Basilio</span> and{" "}
              <span className="font-semibold text-cream">Andrei Basilio</span> — and the
              name comes straight from who they are. Both brothers share the same
              initials, <span className="text-gold-soft">A.B.</span> and{" "}
              <span className="text-gold-soft">A.B.</span>, so the company became
              AB² — AB Squared.
            </p>
            <p>
              What started as two brothers working side by side has grown into a
              professional lawn care and landscaping company serving homeowners,
              businesses, and churches across North Texas. Their Christian faith
              shapes everything — from the way they communicate to the quality of
              work delivered on every single property.
            </p>
            <p className="font-display text-lg font-semibold text-gold-soft">
              &ldquo;{business.tagline}&rdquo;
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {coreValues.map((v) => (
              <div
                key={v.name}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
              >
                <p className="font-display text-sm font-bold text-cream">{v.name}</p>
                <p className="mt-0.5 text-xs leading-snug text-cream/55">{v.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
