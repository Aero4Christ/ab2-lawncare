"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// Total run time before the overlay is removed (ms).
const DURATION = 3850;

export default function SplashScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Respect reduced-motion: skip straight past the intro.
    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!reduced) document.body.style.overflow = "hidden";
    const t = setTimeout(() => {
      document.body.style.overflow = "";
      setDone(true);
    }, reduced ? 0 : DURATION);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
      style={{ animation: "splash-overlay-out 0.55s ease 3.25s forwards" }}
      role="status"
      aria-label="Loading AB² Lawncare and Landscape"
    >
      {/* Background flips from dark to cream during the morph */}
      <div
        className="absolute inset-0 bg-cream"
        style={{ opacity: 0, animation: "splash-fadein 0.5s ease 2.25s forwards" }}
      />

      <div className="relative flex h-64 w-64 items-center justify-center">
        {/* Progress ring drawing around the logo */}
        <svg
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden
          className="absolute inset-0 h-full w-full"
          style={{ transform: "rotate(-90deg)" }}
        >
          <circle
            cx="100"
            cy="100"
            r="94"
            stroke="var(--color-gold)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="591"
            style={{
              strokeDashoffset: 591,
              animation:
                "splash-draw 1.1s ease-out 0.5s forwards, splash-blink 0.6s linear 1.65s forwards",
            }}
          />
        </svg>

        {/* Original logo (light) shown on the dark background */}
        <Image
          src="/brand/logo-original.png"
          alt=""
          width={300}
          height={200}
          priority
          className="absolute h-auto w-40 select-none"
          style={{
            opacity: 0,
            animation:
              "splash-in 0.45s ease 0.1s forwards, splash-blink 0.6s linear 1.65s forwards, splash-out 0.5s ease 2.3s forwards",
          }}
        />

        {/* New logo (dark + gold) revealed on the cream background */}
        <Image
          src="/brand/logo.png"
          alt="AB² Lawncare and Landscape"
          width={300}
          height={200}
          priority
          className="absolute h-auto w-44 select-none"
          style={{ opacity: 0, animation: "splash-pop 0.55s ease 2.45s forwards" }}
        />
      </div>
    </div>
  );
}
