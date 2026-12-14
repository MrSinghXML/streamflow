"use client";

import { useMemo, useState } from "react";
import { FileText } from "lucide-react";
import { AUDIT_COMPANY, AUDIT_ITEMS, WAVES, type AuditItem, type Mode } from "@/lib/content";
import { formatMoney } from "@/lib/model";
import { useStore } from "@/lib/store";
import { BeforeAfter, ModeTag } from "./primitives";
import { TabList } from "./Tabs";

const TABS = [
  { id: "matrix", label: "Opportunity matrix" },
  { id: "roadmap", label: "90-day roadmap" },
  { id: "summary", label: "Executive summary" },
];

const pos = (v: number) => 6 + ((v - 1) / 9) * 88; // 1–10 → 6%–94%
const maxVal = Math.max(...AUDIT_ITEMS.map((a) => a.annualUSD));

export function AuditPreview() {
  const { currency } = useStore();
  const [tab, setTab] = useState("matrix");
  const [sel, setSel] = useState<string>("W01");
  const [filter, setFilter] = useState<"all" | Mode>("all");
  const item = AUDIT_ITEMS.find((a) => a.id === sel)!;

  const totals = useMemo(() => {
    const auto = AUDIT_ITEMS.filter((a) => a.mode === "automate");
    const assist = AUDIT_ITEMS.filter((a) => a.mode === "assist");
    return {
      all: AUDIT_ITEMS.reduce((s, a) => s + a.annualUSD, 0),
      auto: auto.reduce((s, a) => s + a.annualUSD, 0),
      assist: assist.reduce((s, a) => s + a.annualUSD, 0),
      nAuto: auto.length, nAssist: assist.length,
      wave1: AUDIT_ITEMS.filter((a) => a.wave === 1).reduce((s, a) => s + a.annualUSD, 0),
    };
  }, []);

  return (
    <section id="sample-audit" className="scroll-mt-16 border-t border-rule py-24 md:py-32">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="display">Inside the StreamFlow audit</h2>
          <p>
            You should see what you are buying. This is the working report from a sample engagement: every workflow
            scored on implementation effort against revenue and speed impact, tagged Automate or Assist, and sequenced
            into a 90-day plan with a named owner.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-[8px] border border-rule bg-panel shadow-[0_1px_0_#E2E4E9,0_24px_48px_-32px_rgba(17,19,21,.25)]">
          {/* Report chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule bg-paper/70 px-5 py-3.5 md:px-6">
            <div className="flex items-center gap-2.5 text-[.875rem]">
              <FileText aria-hidden="true" className="size-4 text-ink-3" strokeWidth={1.6} />
              <span className="font-medium">AI opportunity matrix and roadmap</span>
              <span className="hidden text-ink-3 md:inline">for {AUDIT_COMPANY}</span>
            </div>
            <span className="text-[.8125rem] text-ink-3">Sample report, interactive</span>
          </div>

          <TabList
            tabs={TABS} active={tab} onChange={setTab} idBase="audit" label="Audit report sections"
            className="flex gap-1 overflow-x-auto border-b border-rule px-3 md:px-4"
            tabClass={(on) => `relative -mb-px whitespace-nowrap border-b-2 px-3 py-3 text-[.875rem] transition-colors duration-150 ${on ? "border-ink font-medium text-ink" : "border-transparent text-ink-2 hover:text-ink"}`}
          />

          {tab === "matrix" && (
            <div role="tabpanel" id="audit-panel-matrix" aria-labelledby="audit-tab-matrix" className="grid lg:grid-cols-[1.35fr_1fr]">
              <div className="border-b border-rule p-5 md:p-6 lg:border-b-0 lg:border-r">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div role="radiogroup" aria-label="Filter workflows" className="inline-flex rounded-[5px] border border-rule bg-paper p-0.5 text-[.8125rem]">
                    {(["all", "automate", "assist"] as const).map((f) => (
                      <button key={f} role="radio" aria-checked={filter === f} onClick={() => setFilter(f)}
                        className={`h-8 rounded-[3px] px-3 transition-colors duration-150 ${filter === f ? "bg-white font-medium shadow-[0_0_0_1px_#E2E4E9]" : "text-ink-2 hover:text-ink"}`}>
                        {f === "all" ? "All 10" : f === "automate" ? `Automate (${totals.nAuto})` : `Assist (${totals.nAssist})`}
                      </button>
                    ))}
                  </div>
                  <span className="text-[.75rem] text-ink-3">Circle size = annual value</span>
                </div>

                <div className="mt-5 grid grid-cols-[1.25rem_1fr] gap-2">
                  <div className="flex items-center justify-center">
                    <span className="-rotate-90 whitespace-nowrap text-[.75rem] text-ink-3">Revenue and speed impact</span>
                  </div>
                  <div>
                    <div className="relative aspect-square w-full sm:aspect-[4/3] rounded-[4px] border border-rule bg-[linear-gradient(#EEF0F3_1px,transparent_1px),linear-gradient(90deg,#EEF0F3_1px,transparent_1px)] bg-[size:10%_10%]">
                      {/* quadrants */}
                      <div className="absolute left-0 top-0 h-1/2 w-1/2 bg-auto-wash/70" />
                      <span className="absolute left-2 top-2 text-[.75rem] font-medium text-auto">Do first</span>
                      <span className="absolute right-2 top-2 text-[.75rem] text-ink-3">Plan and resource</span>
                      <span className="absolute bottom-2 left-2 text-[.75rem] text-ink-3">Quick fixes</span>
                      <span className="absolute bottom-2 right-2 text-[.75rem] text-ink-3">Deprioritise</span>
                      <div className="absolute inset-y-0 left-1/2 w-px bg-rule" />
                      <div className="absolute inset-x-0 top-1/2 h-px bg-rule" />

                      {AUDIT_ITEMS.map((a) => {
                        const dim = filter !== "all" && a.mode !== filter;
                        const size = 18 + Math.sqrt(a.annualUSD / maxVal) * 26;
                        const on = a.id === sel;
                        return (
                          <button
                            key={a.id}
                            onClick={() => setSel(a.id)}
                            aria-pressed={on}
                            aria-label={`${a.id} ${a.name}. ${a.mode === "automate" ? "Automate" : "Assist"}. Effort ${a.effort} of 10, impact ${a.impact} of 10, ${formatMoney(a.annualUSD, currency)} per year.`}
                            disabled={dim}
                            className={`group absolute h-[calc(var(--s)*.62)] w-[calc(var(--s)*.62)] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[opacity,box-shadow] duration-150 sm:h-[var(--s)] sm:w-[var(--s)] ${dim ? "opacity-15" : ""}`}
                            style={{ left: `${pos(a.effort)}%`, top: `${100 - pos(a.impact)}%`, ["--s" as string]: `${size}px` }}
                          >
                            <span
                              className={`absolute inset-0 rounded-full border-2 ${a.mode === "automate" ? "border-auto-mark bg-auto-mark/20" : "border-assist bg-assist/15"} ${on ? "ring-2 ring-ink ring-offset-2" : "group-hover:ring-1 group-hover:ring-ink/40 group-hover:ring-offset-1"}`}
                            />
                            <span className="num pointer-events-none absolute left-full top-1/2 ml-1 -translate-y-1/2 text-[.625rem] sm:ml-1.5 sm:text-[.6875rem] font-medium text-ink-2">{a.id}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-2 flex justify-between text-[.75rem] text-ink-3">
                      <span>Low effort</span><span>Implementation effort</span><span>High effort</span>
                    </div>
                  </div>
                </div>
              </div>

              <Detail item={item} currency={currency} />
            </div>
          )}

          {tab === "roadmap" && (
            <div role="tabpanel" id="audit-panel-roadmap" aria-labelledby="audit-tab-roadmap" className="grid md:grid-cols-3">
              {WAVES.map((w, i) => {
                const items = AUDIT_ITEMS.filter((a) => a.wave === w.wave);
                const sum = items.reduce((s, a) => s + a.annualUSD, 0);
                return (
                  <div key={w.wave} className={`p-5 md:p-6 ${i ? "border-t border-rule md:border-l md:border-t-0" : ""}`}>
                    <div className="flex items-baseline justify-between">
                      <h3 className="text-[.9375rem] font-medium">Wave {w.wave}</h3>
                      <span className="num text-[.8125rem] text-ink-3">{w.window}</span>
                    </div>
                    <p className="mt-1.5 text-[.8125rem] leading-snug text-ink-2">{w.focus}</p>
                    <ul className="mt-4 space-y-2">
                      {items.map((a) => (
                        <li key={a.id}>
                          <button
                            onClick={() => { setSel(a.id); setTab("matrix"); }}
                            className="w-full rounded-[5px] border border-rule px-3 py-2.5 text-left transition-colors duration-150 hover:border-[#c4c8cf] hover:bg-paper"
                          >
                            <span className="flex items-start justify-between gap-2">
                              <span className="text-[.8125rem] font-medium leading-snug">{a.name}</span>
                              <ModeTag mode={a.mode} />
                            </span>
                            <span className="mt-1.5 flex items-center justify-between text-[.75rem]">
                              <span className="text-ink-3">{a.owner}</span>
                              <span className="num font-medium">{formatMoney(a.annualUSD, currency)}</span>
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                    <div className="num mt-4 flex justify-between border-t border-rule pt-3 text-[.8125rem]">
                      <span className="text-ink-2">Wave value</span>
                      <span className="font-semibold text-auto">{formatMoney(sum, currency)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === "summary" && (
            <div role="tabpanel" id="audit-panel-summary" aria-labelledby="audit-tab-summary" className="grid gap-8 p-5 md:grid-cols-[1fr_1.2fr] md:p-8">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-7 self-start">
                {[
                  { k: "Annual value identified", v: formatMoney(totals.all, currency), c: "text-auto" },
                  { k: "Released in wave 1", v: formatMoney(totals.wave1, currency), c: "" },
                  { k: "Automate workflows", v: `${totals.nAuto}`, sub: formatMoney(totals.auto, currency), c: "text-auto" },
                  { k: "Assist workflows", v: `${totals.nAssist}`, sub: formatMoney(totals.assist, currency), c: "text-assist" },
                ].map((x) => (
                  <div key={x.k}>
                    <dt className="text-[.8125rem] text-ink-2">{x.k}</dt>
                    <dd className={`display num mt-1 text-[2rem] leading-none ${x.c}`}>{x.v}</dd>
                    {x.sub && <dd className="num mt-1 text-[.8125rem] text-ink-3">{x.sub} per year</dd>}
                  </div>
                ))}
              </dl>
              <div className="space-y-4 text-[.9375rem] leading-[1.65] text-ink-2">
                <p>
                  <span className="font-medium text-ink">The constraint is quote speed, not headcount.</span> Halden loses most
                  contested quotes to carriers who reply the same day. Automating quote intake and pricing (W01) is the single
                  largest lever and is low effort because pricing rules already exist.
                </p>
                <p>
                  <span className="font-medium text-ink">Cash is stuck behind paperwork.</span> Invoices wait four days for a
                  clerk to match proof of delivery. Automating the match (W03) shortens time to invoice to two hours.
                </p>
                <p>
                  <span className="font-medium text-ink">Judgement stays with people.</span> Exception handling, renewals and
                  RFPs are Assist workflows: AI prepares, a named owner decides. Each has an adoption metric reviewed weekly.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Detail({ item, currency }: { item: AuditItem; currency: "USD" | "INR" }) {
  return (
    <div className="p-5 md:p-6" aria-live="polite">
      <div className="flex items-center justify-between gap-3">
        <span className="num text-[.8125rem] text-ink-3">{item.id}, {item.dept}</span>
        <ModeTag mode={item.mode} size="md" />
      </div>
      <h3 className="display mt-2 text-[1.6rem] leading-tight">{item.name}</h3>

      <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-rule py-4">
        <div>
          <dt className="text-[.75rem] text-ink-3">Cycle time</dt>
          <dd className="mt-1 text-[.9375rem]"><BeforeAfter before={item.before} after={item.after} /></dd>
        </div>
        <div>
          <dt className="text-[.75rem] text-ink-3">Annual value</dt>
          <dd className="num mt-1 text-[.9375rem] font-semibold text-auto">{formatMoney(item.annualUSD, currency)}</dd>
        </div>
        {[
          { k: "Implementation effort", v: item.effort, c: "bg-ink-2" },
          { k: "Revenue and speed impact", v: item.impact, c: item.mode === "automate" ? "bg-auto-mark" : "bg-assist" },
        ].map((s) => (
          <div key={s.k}>
            <dt className="text-[.75rem] text-ink-3">{s.k}</dt>
            <dd className="mt-1.5 flex items-center gap-2">
              <span className="flex flex-1 gap-[2px]" aria-hidden="true">
                {Array.from({ length: 10 }, (_, i) => (
                  <span key={i} className={`h-1.5 flex-1 rounded-[1px] ${i < s.v ? s.c : "bg-rule-2"}`} />
                ))}
              </span>
              <span className="num text-[.8125rem] font-medium">{s.v}/10</span>
            </dd>
          </div>
        ))}
      </dl>

      <dl className="mt-4 space-y-3 text-[.875rem]">
        <div className="grid grid-cols-[7rem_1fr] gap-3">
          <dt className="text-ink-3">Owner</dt><dd>{item.owner}</dd>
        </div>
        <div className="grid grid-cols-[7rem_1fr] gap-3">
          <dt className="text-ink-3">{item.mode === "automate" ? "Exception path" : "Human approver"}</dt><dd>{item.control}</dd>
        </div>
        <div className="grid grid-cols-[7rem_1fr] gap-3">
          <dt className="text-ink-3">Roadmap</dt><dd>Wave {item.wave}, {WAVES[item.wave - 1].window.toLowerCase()}</dd>
        </div>
        <div className="grid grid-cols-[7rem_1fr] gap-3">
          <dt className="text-ink-3">Why</dt><dd className="leading-relaxed text-ink-2">{item.rationale}</dd>
        </div>
      </dl>
    </div>
  );
}
