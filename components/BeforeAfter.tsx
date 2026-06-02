"use client";

import { useRef, useState, useCallback } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

export default function BeforeAfter({
  before,
  after,
  label,
  note,
}: {
  before: string;
  after: string;
  label: string;
  note?: string;
}) {
  const [pos, setPos] = useState(50);
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const update = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  return (
    <figure className="group">
      <div
        ref={ref}
        className="relative aspect-[3/4] w-full select-none overflow-hidden rounded-3xl shadow-card ring-1 ring-deep/10"
      >
        {/* After (base) */}
        <Image
          src={after}
          alt={`${label}: after`}
          fill
          sizes="(max-width: 768px) 90vw, 40vw"
          className="object-cover"
          draggable={false}
        />
        <span className="absolute right-3 top-3 rounded-full bg-creation/90 px-3 py-1 text-xs font-bold text-cream shadow">
          After
        </span>

        {/* Before (clipped) */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <Image
            src={before}
            alt={`${label}: before`}
            fill
            sizes="(max-width: 768px) 90vw, 40vw"
            className="object-cover"
            draggable={false}
          />
          <span className="absolute left-3 top-3 rounded-full bg-ink/75 px-3 py-1 text-xs font-bold text-cream shadow">
            Before
          </span>
        </div>

        {/* Draggable rail (generous hit area). touch-action:none so that while
            you hold the handle the page will not scroll; touching the image
            anywhere else still scrolls normally. */}
        <div
          role="slider"
          aria-label={`Reveal slider for ${label}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          tabIndex={0}
          className="absolute inset-y-0 z-10 flex w-12 -translate-x-1/2 cursor-ew-resize touch-none items-center justify-center"
          style={{ left: `${pos}%` }}
          onPointerDown={(e) => {
            (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
            setActive(true);
          }}
          onPointerMove={(e) => active && update(e.clientX)}
          onPointerUp={() => setActive(false)}
          onPointerCancel={() => setActive(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
            if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
          }}
        >
          {/* visible line */}
          <span className="pointer-events-none absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-cream shadow-[0_0_0_1px_rgba(15,28,17,0.15)]" />
          {/* handle */}
          <span
            className={`pointer-events-none flex h-11 w-11 items-center justify-center rounded-full bg-cream text-creation shadow-card ring-1 ring-deep/10 transition-transform ${
              active ? "scale-110" : "group-hover:scale-105"
            }`}
          >
            <MoveHorizontal className="h-5 w-5" strokeWidth={2.5} />
          </span>
        </div>
      </div>
      <figcaption className="mt-4 px-1">
        <p className="font-display text-lg font-bold text-deep">{label}</p>
        {note && <p className="mt-1 text-sm text-stone">{note}</p>}
      </figcaption>
    </figure>
  );
}
