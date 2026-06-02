import { Leaf, ShieldCheck, Clock, Heart, MapPin, Sparkles } from "lucide-react";

const items = [
  { icon: ShieldCheck, text: "Dependable & Professional" },
  { icon: Heart, text: "Faith-Driven Service" },
  { icon: Clock, text: "On Time, Every Time" },
  { icon: Sparkles, text: "Free Estimates" },
  { icon: MapPin, text: "Locally Owned in Wichita Falls" },
  { icon: Leaf, text: "Residential · Commercial · Churches" },
];

export default function TrustBar() {
  const row = [...items, ...items];
  return (
    <div className="border-y border-deep/10 bg-mint/60">
      <div className="relative flex overflow-hidden py-4">
        <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10">
          {row.map((it, i) => (
            <span
              key={i}
              className="flex items-center gap-2.5 whitespace-nowrap text-sm font-semibold text-deep/80"
            >
              <it.icon className="h-4 w-4 text-creation" strokeWidth={2.2} />
              {it.text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
