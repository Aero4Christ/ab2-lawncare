import { Check } from "lucide-react";
import { services, type Service } from "@/lib/content";
import { SectionHeading } from "./ui";
import { ServiceIcon } from "./Icons";

function Card({ service }: { service: Service }) {
  return (
    <div className="group relative flex flex-col rounded-3xl border border-deep/8 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-creation/30 hover:shadow-card">
      <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-creation transition-colors group-hover:bg-creation group-hover:text-cream">
        <ServiceIcon
          name={service.icon}
          className={service.icon === "mower" ? "h-9 w-9" : "h-7 w-7"}
        />
      </div>
      <h3 className="text-xl font-bold text-deep">{service.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-stone">{service.blurb}</p>
      <ul className="mt-5 space-y-2.5 border-t border-deep/8 pt-5">
        {service.items.map((it) => (
          <li key={it} className="flex items-center gap-2.5 text-sm font-medium text-deep/85">
            <Check className="h-4 w-4 shrink-0 text-creation" strokeWidth={3} />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="What We Do"
          title={
            <>
              Full-service care for
              <br className="hidden sm:block" /> every outdoor space
            </>
          }
          intro="From a weekly mow to a full landscape renovation, the Basilio brothers handle it with the same attention to detail, and the same promise to leave your property better than we found it."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Card key={s.title} service={s} />
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-stone">
          Need something not listed?{" "}
          <a href="#contact" className="font-bold text-creation underline-offset-4 hover:underline">
            Just ask, we do a little of everything.
          </a>
        </p>
      </div>
    </section>
  );
}
