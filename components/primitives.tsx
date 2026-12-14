"use client";

import { useEffect, useRef, useState } from "react";
import { MoveRight } from "lucide-react";
import type { Mode } from "@/lib/content";
import { useStore } from "@/lib/store";

export function Wordmark({ className = "", inverse = false }: { className?: string; inverse?: boolean }) {
  const ink = inverse ? "#FAF9F6" : "#111315";
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true">
        <path d="M1 3h5M1 8h3M1 13h6" stroke="#7A808A" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M9 8h12" stroke={inverse ? "#34D399" : "#0F766E"} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M6 3c2 0 2.5 5 4 5M4 8h6M7 13c1.6 0 2-5 3-5" stroke={ink} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </svg>
      <span className="display text-[1.3rem] leading-none" style={{ fontWeight: 500, letterSpacing: "-0.015em", color: ink }}>
        StreamFlow
      </span>
    </span>
  );
}

export function ModeTag({ mode, size = "sm" }: { mode: Mode; size?: "sm" | "md" }) {
  const label = mode === "automate" ? "Automate" : "Assist";
  return (
    <span className={mode === "automate" ? "tag-auto" : "tag-assist"} style={size === "md" ? { height: "1.6rem", fontSize: ".8125rem" } : undefined}>
      <span aria-hidden="true" className="inline-block size-1.5 rounded-full" style={{ background: "currentColor" }} />
      {label}
    </span>
  );
}

export function BeforeAfter({ before, after, className = "" }: { before: string; after: string; className?: string }) {
  return (
    <span className={`num inline-flex items-center gap-1.5 whitespace-nowrap ${className}`}>
      <span className="text-ink-3 line-through decoration-ink-3/40">{before}</span>
      <MoveRight aria-hidden="true" className="size-3.5 text-ink-3" strokeWidth={1.5} />
      <span className="sr-only">to</span>
      <span className="font-medium text-ink">{after}</span>
    </span>
  );
}

export function CurrencyToggle({ compact = false }: { compact?: boolean }) {
  const { currency, setCurrency } = useStore();
  return (
    <div role="radiogroup" aria-label="Display currency" className="inline-flex h-9 items-center rounded-[5px] border border-rule bg-white p-0.5">
      {(["USD", "INR"] as const).map((c) => {
        const on = currency === c;
        return (
          <button
            key={c}
            role="radio"
            aria-checked={on}
            onClick={() => setCurrency(c)}
            className={`num h-full rounded-[3px] px-2.5 text-[.8125rem] font-medium transition-colors duration-150 ${on ? "bg-ink text-paper" : "text-ink-2 hover:text-ink"}`}
          >
            {c === "USD" ? (compact ? "$" : "USD $") : compact ? "₹" : "INR ₹"}
          </button>
        );
      })}
    </div>
  );
}

/** Tweens a number over ~220ms whenever `value` changes. Snaps when reduced motion is on. */
export function AnimatedNumber({ value, format }: { value: number; format: (v: number) => string }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setShown(value); from.current = value; return; }
    const start = performance.now();
    const a = from.current;
    const dur = 220;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      const v = a + (value - a) * e;
      setShown(v);
      from.current = v;
      if (k < 1) raf.current = requestAnimationFrame(tick);
    };
    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(tick);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
  }, [value]);

  return <span className="num">{format(shown)}</span>;
}
