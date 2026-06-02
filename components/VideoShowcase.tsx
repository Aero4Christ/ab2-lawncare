import { videos } from "@/lib/content";
import { SectionHeading } from "./ui";

export default function VideoShowcase() {
  return (
    <section className="relative overflow-hidden bg-forest py-20 text-cream sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-60" />
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-creation/25 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          dark
          eyebrow="On The Job"
          title="The work, in motion"
          intro="Clean lines, sharp edges, and a finish you can see. A quick look at the AB² crew doing what they do best."
        />

        <div className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-3">
          {videos.map((v) => (
            <figure key={v.label} className="group">
              <div className="relative aspect-[9/16] overflow-hidden rounded-3xl bg-ink shadow-card ring-1 ring-white/10">
                <video
                  className="h-full w-full object-cover"
                  poster={v.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                >
                  <source src={v.webm} type="video/webm" />
                  <source src={v.mp4} type="video/mp4" />
                </video>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
              </div>
              <figcaption className="mt-3 text-center text-sm font-semibold text-cream/85">
                {v.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
