import { Leaf, Sprout, Wind } from "lucide-react";

// Custom mower glyph (lucide has none that fits well)
function Mower({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M3 17h7l1.5-5H21" />
      <path d="M21 12v5a2 2 0 0 1-2 2h-1" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="17" cy="19" r="2" />
      <path d="M3 13v4" />
      <path d="M10 12V8m3 4V9m3 3V7" />
    </svg>
  );
}

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8v8.44C19.61 23.08 24 18.09 24 12.07Z" />
    </svg>
  );
}

export function ServiceIcon({
  name,
  className,
}: {
  name: "mower" | "leaf" | "broom" | "sprout";
  className?: string;
}) {
  switch (name) {
    case "mower":
      return <Mower className={className} />;
    case "leaf":
      return <Leaf className={className} strokeWidth={2} />;
    case "broom":
      return <Wind className={className} strokeWidth={2} />;
    case "sprout":
      return <Sprout className={className} strokeWidth={2} />;
  }
}
