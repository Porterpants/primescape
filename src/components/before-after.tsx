"use client";

import Image from "next/image";
import { useId, useState } from "react";

export function BeforeAfter({
  before,
  after,
  className,
}: {
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  className?: string;
}) {
  const id = useId();
  const [pct, setPct] = useState(55);

  return (
    <div className={className}>
      <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-white">
        <Image
          src={after.src}
          alt={after.alt}
          width={1600}
          height={900}
          className="h-auto w-full"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
        >
          <Image
            src={before.src}
            alt={before.alt}
            width={1600}
            height={900}
            className="h-auto w-full"
          />
        </div>

        <div
          className="absolute inset-y-0"
          style={{ left: `${pct}%` }}
          aria-hidden
        >
          <div className="h-full w-[2px] bg-white/90 shadow" />
          <div className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-black shadow">
            <span className="text-xs font-semibold">↔</span>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/40 to-transparent p-4">
          <label htmlFor={id} className="sr-only">
            Before/after slider
          </label>
          <input
            id={id}
            type="range"
            min={0}
            max={100}
            value={pct}
            onChange={(e) => setPct(Number(e.target.value))}
            className="w-full accent-[var(--c-copper)]"
          />
        </div>
      </div>
    </div>
  );
}
