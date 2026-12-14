"use client";

import { useState } from "react";
import { DEPARTMENTS, type UseCase } from "@/lib/content";
import { BeforeAfter, ModeTag } from "./primitives";
import { TabList } from "./Tabs";

export function DeptMatrix() {
  const [active, setActive] = useState(DEPARTMENTS[0].id);
  const dept = DEPARTMENTS.find((d) => d.id === active)!;

  return (
    <section id="use-cases" className="scroll-mt-16 border-t border-rule bg-[#F4F3EF] py-24 md:py-32">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="display">Departmental automation matrix</h2>
          <p>
            The same rule applies in every function. Work with fixed rules and clean inputs is automated outright, with an
            exception path. Work that needs judgement is assisted, with a named person who decides.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[15rem_1fr]">
          <TabList
            tabs={DEPARTMENTS.map((d) => ({ id: d.id, label: d.label }))}
            active={active} onChange={setActive} idBase="dept" label="Departments"
            className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible"
            tabClass={(on) =>
              `whitespace-nowrap rounded-[5px] px-4 py-2.5 text-left text-[.9375rem] transition-colors duration-150 ${on ? "bg-ink text-paper" : "text-ink-2 hover:bg-white hover:text-ink"}`
            }
          />

          <div role="tabpanel" id={`dept-panel-${dept.id}`} aria-labelledby={`dept-tab-${dept.id}`} tabIndex={0}
            className="grid overflow-hidden rounded-[8px] border border-rule bg-panel md:grid-cols-2">
            <Column mode="automate" title="Full automation" sub="AI runs it end to end. People handle exceptions." items={dept.automate} />
            <Column mode="assist" title="AI-assisted acceleration" sub="AI prepares and drafts. A named person decides." items={dept.assist} border />
          </div>
        </div>
      </div>
    </section>
  );
}

function Column({ mode, title, sub, items, border }: { mode: "automate" | "assist"; title: string; sub: string; items: UseCase[]; border?: boolean }) {
  return (
    <div className={`p-5 md:p-7 ${border ? "border-t border-rule md:border-l md:border-t-0" : ""}`}>
      <div className="flex items-center gap-3">
        <ModeTag mode={mode} size="md" />
        <h3 className="text-[1rem] font-medium">{title}</h3>
      </div>
      <p className="mt-2 text-[.8125rem] text-ink-3">{sub}</p>
      <ul className="mt-5 divide-y divide-rule-2">
        {items.map((u) => (
          <li key={u.name} className="py-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span className="text-[.9375rem] font-medium">{u.name}</span>
              <BeforeAfter before={u.before} after={u.after} className="text-[.8125rem]" />
            </div>
            <p className="mt-1.5 text-[.875rem] leading-relaxed text-ink-2">{u.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
