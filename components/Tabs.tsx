"use client";

import { useRef, type KeyboardEvent } from "react";

/** WAI-ARIA tabs with roving tabindex and automatic activation. */
export function TabList({
  tabs, active, onChange, idBase, label, className = "", tabClass,
}: {
  tabs: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
  idBase: string;
  label: string;
  className?: string;
  tabClass: (on: boolean) => string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent, i: number) => {
    let n = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % tabs.length;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = tabs.length - 1;
    if (n < 0) return;
    e.preventDefault();
    onChange(tabs[n].id);
    refs.current[n]?.focus();
  };
  return (
    <div role="tablist" aria-label={label} className={className}>
      {tabs.map((t, i) => {
        const on = t.id === active;
        return (
          <button
            key={t.id}
            ref={(el) => { refs.current[i] = el; }}
            role="tab"
            id={`${idBase}-tab-${t.id}`}
            aria-selected={on}
            aria-controls={`${idBase}-panel-${t.id}`}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={tabClass(on)}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
