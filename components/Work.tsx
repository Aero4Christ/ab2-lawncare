import Image from "next/image";
import { Hand } from "lucide-react";
import { transformations, gallery } from "@/lib/content";
import { SectionHeading } from "./ui";
import BeforeAfter from "./BeforeAfter";

export default function Work() {
  return (
    <section id="work" className="bg-mint/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Real Results"
          title="See the difference for yourself"
          intro="No stock photos — every one of these is a real Wichita Falls property the brothers transformed. Drag the slider to watch the before become the after."
        />

        {/* Interactive sliders */}
        <div className="mt-14 grid items-start gap-8 sm:grid-cols-2 lg:gap-12">
          {transformations.map((t) => (
            <BeforeAfter key={t.label} {...t} />
          ))}
        </div>

        <p className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-stone">
          <Hand className="h-4 w-4 text-creation" /> Drag the handle to compare
        </p>

        {/* Gallery */}
        <div className="mt-16">
          <h3 className="text-center font-display text-2xl font-bold text-deep">
            More of our work
          </h3>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
            {gallery.map((g, i) => (
              <div
                key={g.src}
                className={`group relative overflow-hidden rounded-2xl shadow-soft ring-1 ring-deep/10 ${
                  i === 0 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={g.src}
                    alt={g.label}
                    fill
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-transparent" />
                  <span className="absolute bottom-3 left-3 right-3 text-sm font-bold text-cream drop-shadow">
                    {g.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
