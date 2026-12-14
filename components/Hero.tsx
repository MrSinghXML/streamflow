"use client";

import { AUDIT_ITEMS, BENCHMARKS } from "@/lib/content";
import { formatMoney } from "@/lib/model";
import { useStore } from "@/lib/store";
import { BeforeAfter, ModeTag } from "./primitives";

const EXCERPT = ["W01", "W02", "W03", "W08"].map((id) => AUDIT_ITEMS.find((a) => a.id === id)!);

export function Hero() {
  const { currency } = useStore();
  const total = EXCERPT.reduce((s, a) => s + a.annualUSD, 0);

  return (
    <section id="top" className="pt-12 md:pt-20">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[1.12fr_1fr] lg:items-center lg:gap-16">
        <div className="max-w-[40rem]">
          <p className="text-[.9375rem] text-ink-2">AI workflow audits for operating leaders</p>
          <h1 className="display mt-5 text-[clamp(2.4rem,1.5rem+3.2vw,3.85rem)] leading-[1.04]">
            Know which work AI should run, which it should speed up, and what the speed is worth.
          </h1>
          <p className="mt-6 max-w-[33rem] text-[1.125rem] leading-[1.6] text-ink-2">
            StreamFlow maps how your company actually operates, then names every workflow to fully automate and every
            one to accelerate with a human in the loop. Each recommendation comes with its cycle time, its owner and the
            revenue it unlocks.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#simulator" className="btn btn-primary">Simulate your AI uplift</a>
            <a href="#sample-audit" className="btn btn-secondary">Inspect sample audit report</a>
          </div>
        </div>

        {/* Audit excerpt: the deliverable, shown first */}
        <figure className="min-w-0 rounded-[8px] border border-rule bg-panel shadow-[0_1px_0_#E2E4E9,0_12px_32px_-18px_rgba(17,19,21,.18)]">
          <figcaption className="flex items-baseline justify-between gap-4 border-b border-rule px-5 py-4">
            <span className="text-[.875rem] font-medium">Opportunity register, excerpt</span>
            <span className="text-[.8125rem] text-ink-3">Sample audit, wave 1–2</span>
          </figcaption>
          <table className="w-full text-left text-[.875rem]">
            <caption className="sr-only">Four workflows from a sample StreamFlow audit with recommendation, cycle time change and annual value</caption>
            <thead className="text-[.75rem] text-ink-3">
              <tr className="border-b border-rule-2">
                <th scope="col" className="px-5 py-2.5 font-normal">Workflow</th>
                <th scope="col" className="hidden px-2 py-2.5 font-normal sm:table-cell">Cycle time</th>
                <th scope="col" className="px-5 py-2.5 text-right font-normal">Annual value</th>
              </tr>
            </thead>
            <tbody>
              {EXCERPT.map((a) => (
                <tr key={a.id} className="border-b border-rule-2 last:border-0 align-top">
                  <td className="px-5 py-3.5">
                    <div className="font-medium leading-snug">{a.name}</div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <ModeTag mode={a.mode} />
                      <BeforeAfter before={a.before} after={a.after} className="text-[.8125rem] sm:hidden" />
                    </div>
                  </td>
                  <td className="hidden px-2 py-3.5 sm:table-cell">
                    <BeforeAfter before={a.before} after={a.after} className="text-[.8125rem]" />
                  </td>
                  <td className="num px-5 py-3.5 text-right font-medium">{formatMoney(a.annualUSD, currency)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-rule bg-paper/60">
                <td colSpan={2} className="px-5 py-3.5 text-[.8125rem] text-ink-2 sm:table-cell">
                  <a href="#sample-audit" className="underline decoration-rule underline-offset-4 hover:decoration-ink">
                    Open the full sample audit
                  </a>
                </td>
                <td className="num px-5 py-3.5 text-right text-[1.05rem] font-semibold text-auto">{formatMoney(total, currency)}</td>
              </tr>
            </tfoot>
          </table>
        </figure>
      </div>

      <div className="wrap mt-16 md:mt-20">
        <dl className="grid grid-cols-2 border-y border-rule md:grid-cols-4">
          {BENCHMARKS.map((b, i) => (
            <div key={b.label} className={`flex flex-col px-1 py-6 md:px-6 ${i % 2 ? "pl-5 border-l border-rule" : ""} ${i > 0 ? "md:border-l md:border-rule md:pl-6" : "md:pl-0"} ${i > 1 ? "border-t border-rule md:border-t-0" : ""}`}>
              <dt className="order-2 mt-2 text-[.8125rem] leading-snug text-ink-2">{b.label}</dt>
              <dd className="display num order-1 text-[2rem] leading-none">{b.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
