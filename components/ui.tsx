import { Star } from "lucide-react";
import clsx from "clsx";

export function Stars({
  className,
  size = 16,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <span className={clsx("inline-flex items-center gap-0.5", className)} aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          width={size}
          height={size}
          className="fill-gold text-gold"
          strokeWidth={0}
        />
      ))}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
  align = "center",
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  dark?: boolean;
  align?: "center" | "left";
}) {
  return (
    <div
      className={clsx(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left"
      )}
    >
      <p className={clsx("eyebrow", dark ? "text-gold-soft" : "text-creation")}>
        {eyebrow}
      </p>
      <h2
        className={clsx(
          "mt-3 text-3xl font-extrabold sm:text-4xl md:text-[2.75rem] md:leading-[1.1] text-balance",
          dark ? "text-cream" : "text-deep"
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={clsx(
            "mt-4 text-base leading-relaxed sm:text-lg",
            dark ? "text-cream/70" : "text-stone"
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
