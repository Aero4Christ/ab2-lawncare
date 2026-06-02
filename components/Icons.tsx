import { Leaf, Sprout, Wind } from "lucide-react";

// The client's outline lawnmower, rendered via CSS mask so it inherits
// currentColor and recolors on hover exactly like the line icons.
function Mower({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`${className ?? ""} inline-block scale-125 bg-current`}
      style={{
        WebkitMaskImage: "url(/brand/mower.png)",
        maskImage: "url(/brand/mower.png)",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
    />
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
