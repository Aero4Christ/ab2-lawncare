import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { business, serviceArea } from "@/lib/content";
import { FacebookIcon } from "./Icons";
import EstimateForm from "./EstimateForm";

export default function Contact() {
  return (
    <section id="contact" className="bg-mint/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left: pitch + info */}
          <div>
            <p className="eyebrow text-creation">Free Estimates</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] text-deep text-balance sm:text-4xl">
              Let&apos;s make your property the best on the block
            </h2>
            <p className="mt-4 max-w-md text-stone">
              Tell us what you need and we&apos;ll get you a free, no-pressure
              estimate. Prefer to talk? Call or text the brothers directly —
              they answer.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={business.phoneHref}
                className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-deep/5 transition-colors hover:ring-creation/30"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint text-creation">
                  <Phone className="h-5 w-5" strokeWidth={2.5} />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-stone">
                    Call or text
                  </span>
                  <span className="block text-lg font-bold text-deep">
                    {business.phoneDisplay}
                  </span>
                </span>
              </a>

              <a
                href={business.emailHref}
                className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-deep/5 transition-colors hover:ring-creation/30"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint text-creation">
                  <Mail className="h-5 w-5" strokeWidth={2.5} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-stone">
                    Email us
                  </span>
                  <span className="block truncate text-lg font-bold text-deep">
                    {business.email}
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-4 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-deep/5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mint text-creation">
                  <MapPin className="h-5 w-5" strokeWidth={2.5} />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-stone">
                    Proudly serving
                  </span>
                  <span className="mt-1 flex flex-wrap gap-1.5">
                    {serviceArea.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-semibold text-deep"
                      >
                        {t}
                      </span>
                    ))}
                    <span className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-semibold text-deep">
                      + surrounding areas
                    </span>
                  </span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={business.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-deep hover:text-creation"
                >
                  <FacebookIcon className="h-4 w-4" /> Follow on Facebook
                </a>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-stone">
                  <Clock className="h-4 w-4 text-creation" /> Fast response, 7 days a week
                </span>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div>
            <EstimateForm />
          </div>
        </div>
      </div>
    </section>
  );
}
