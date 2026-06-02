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
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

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
        onPointerDown={(e) => {
          dragging.current = true;
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          update(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && update(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerLeave={() => (dragging.current = false)}
      >
        {/* After (base) */}
        <Image
          src={after}
          alt={`${label} — after`}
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
            alt={`${label} — before`}
            fill
            sizes="(max-width: 768px) 90vw, 40vw"
            className="object-cover"
            draggable={false}
          />
          <span className="absolute left-3 top-3 rounded-full bg-ink/75 px-3 py-1 text-xs font-bold text-cream shadow">
            Before
          </span>
        </div>

        {/* Divider + handle */}
        <div
          className="absolute inset-y-0 z-10 w-0.5 bg-cream shadow-[0_0_0_1px_rgba(15,28,17,0.15)]"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-creation shadow-card ring-1 ring-deep/10 transition-transform group-hover:scale-105">
            <MoveHorizontal className="h-5 w-5" strokeWidth={2.5} />
          </div>
        </div>

        {/* Accessible range control */}
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Reveal slider for ${label}`}
          className="absolute inset-x-0 bottom-4 z-20 mx-auto w-[70%] cursor-pointer opacity-0"
        />
      </div>
      <figcaption className="mt-4 px-1">
        <p className="font-display text-lg font-bold text-deep">{label}</p>
        {note && <p className="mt-1 text-sm text-stone">{note}</p>}
      </figcaption>
    </figure>
  );
}
