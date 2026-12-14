"use client";

import { useId, useMemo } from "react";
import { ChevronDown } from "lucide-react";
import {
  BOTTLENECKS, INDUSTRIES, RECLAIM_ASSIST, RECLAIM_AUTO, TEAM_SIZES, USD_TO_INR, WORKING_WEEKS,
  compute, formatDuration, formatMoney, formatRate, int, pct,
  type BottleneckKey, type IndustryKey, type TeamKey,
} from "@/lib/model";
import { useStore } from "@/lib/store";
import { AnimatedNumber } from "./primitives";

const MAX_HOURS = 2000;

export function Calculator() {
  const { calc, setCalc, currency } = useStore();
  const r = useMemo(() => compute(calc), [calc]);
  const ids = { ind: useId(), hrs: useId(), hrsHint: useId() };
  const ind = INDUSTRIES[calc.industry];
  const bn = BOTTLENECKS[calc.bottleneck];
  const team = TEAM_SIZES[calc.team];
  const hoursCap = team.headcount * 40;
  const hoursOver = calc.weeklyHours > hoursCap;

  const setHours = (v: number) => setCalc({ ...calc, weeklyHours: Math.max(0, Math.min(MAX_HOURS, Math.round(v || 0))) });

  // speed bar: log scale so minutes remain visible against days
  const logW = (m: number) => Math.max(1.5, (Math.log10(m + 1) / Math.log10(r.cycleBeforeMin + 1)) * 100);

  return (
    <section id="simulator" className="scroll-mt-16 py-24 md:py-32">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="display">StreamFlow AI opportunity and revenue impact calculator</h2>
          <p>
            Four inputs, the same first-pass model we use before an audit. It separates work AI can run end-to-end from
            work it should accelerate, then prices the speed. Every coefficient is listed under the results.
          </p>
        </div>

        <div className="mt-12 grid overflow-hidden rounded-[8px] border border-rule bg-panel lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Inputs */}
          <form className="space-y-7 border-b border-rule p-6 md:p-8 lg:border-b-0 lg:border-r" onSubmit={(e) => e.preventDefault()} aria-label="Calculator inputs">
            <div>
              <label htmlFor={ids.ind} className="text-[.875rem] font-medium">Industry</label>
              <div className="relative mt-2">
                <select
                  id={ids.ind}
                  className="field appearance-none pr-9"
                  value={calc.industry}
                  onChange={(e) => setCalc({ ...calc, industry: e.target.value as IndustryKey })}
                >
                  {Object.entries(INDUSTRIES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </select>
                <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-3" />
              </div>
            </div>

            <fieldset>
              <legend className="text-[.875rem] font-medium">Team size</legend>
              <div className="mt-2 grid grid-cols-4 rounded-[5px] border border-rule bg-paper p-0.5">
                {Object.entries(TEAM_SIZES).map(([k, v]) => {
                  const on = calc.team === k;
                  return (
                    <label key={k} className={`num relative flex h-10 cursor-pointer items-center justify-center rounded-[3px] text-[.8125rem] transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-assist ${on ? "bg-white font-medium text-ink shadow-[0_0_0_1px_#E2E4E9]" : "text-ink-2 hover:text-ink"}`}>
                      <input type="radio" name="team" value={k} checked={on} onChange={() => setCalc({ ...calc, team: k as TeamKey })} className="sr-only" />
                      {v.label}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-[.875rem] font-medium">Primary bottleneck</legend>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {Object.entries(BOTTLENECKS).map(([k, v]) => {
                  const on = calc.bottleneck === k;
                  return (
                    <label key={k} className={`flex cursor-pointer items-start gap-3 rounded-[5px] border px-3.5 py-3 text-[.875rem] leading-snug transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-assist ${on ? "border-ink bg-white" : "border-rule hover:border-[#c4c8cf]"}`}>
                      <input type="radio" name="bottleneck" value={k} checked={on} onChange={() => setCalc({ ...calc, bottleneck: k as BottleneckKey })} className="sr-only" />
                      <span aria-hidden="true" className={`mt-[3px] grid size-3.5 shrink-0 place-items-center rounded-full border ${on ? "border-ink" : "border-[#b4b9c2]"}`}>
                        {on && <span className="size-1.5 rounded-full bg-ink" />}
                      </span>
                      <span className={on ? "font-medium" : "text-ink-2"}>{v.label}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor={ids.hrs} className="text-[.875rem] font-medium">Current weekly manual hours</label>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number" inputMode="numeric" min={0} max={MAX_HOURS} step={10}
                    aria-label="Weekly manual hours, exact value"
                    className="field num h-8 w-20 px-2 text-right text-[.875rem]"
                    value={calc.weeklyHours}
                    onChange={(e) => setHours(Number(e.target.value))}
                  />
                  <span className="text-[.8125rem] text-ink-3">hrs</span>
                </div>
              </div>
              <input
                id={ids.hrs}
                type="range" min={0} max={MAX_HOURS} step={10}
                value={calc.weeklyHours}
                aria-describedby={ids.hrsHint}
                onChange={(e) => setHours(Number(e.target.value))}
                className="mt-4 w-full accent-ink"
              />
              <p id={ids.hrsHint} className={`mt-2 text-[.8125rem] leading-snug ${hoursOver ? "text-leak" : "text-ink-3"}`} aria-live="polite">
                {hoursOver
                  ? `That is more than a ${team.label} team works in total (about ${int(hoursCap)} hrs). Check the figure or raise team size.`
                  : "Hours your team spends on repetitive work in this area each week."}
              </p>
            </div>
          </form>

          {/* Outputs */}
          <div className="p-6 md:p-8">
            <p className="sr-only" aria-live="polite" aria-atomic="true">
              {`${pct(r.autoPct)} automatable, ${pct(r.assistPct)} assisted. Cycle time ${formatDuration(r.cycleBeforeMin)} to ${formatDuration(r.cycleAfterMin)}. ${int(r.annualHoursReclaimed)} hours reclaimed and ${formatMoney(r.revenueUpliftUSD, currency)} estimated revenue uplift per year.`}
            </p>
            {/* Work split */}
            <div>
              <div className="flex items-baseline justify-between">
                <h3 className="text-[.875rem] font-medium">Work split</h3>
                <span className="text-[.8125rem] text-ink-3">{bn.label}</span>
              </div>
              <div className="mt-3 flex h-3 w-full overflow-hidden rounded-[2px] bg-rule-2" role="img"
                aria-label={`${pct(r.autoPct)} fully automatable, ${pct(r.assistPct)} AI-assisted, ${pct(r.humanPct)} stays human`}>
                <div className="h-full bg-auto-mark transition-[width] duration-200 ease-[var(--ease-snap)]" style={{ width: `${r.autoPct * 100}%` }} />
                <div className="h-full bg-assist transition-[width] duration-200 ease-[var(--ease-snap)]" style={{ width: `${r.assistPct * 100}%`, marginLeft: 2 }} />
              </div>
              <dl className="mt-4 grid grid-cols-3 gap-4">
                {[
                  { k: "Fully automatable", v: r.autoPct, c: "text-auto", dot: "bg-auto-mark" },
                  { k: "AI-assisted, human decides", v: r.assistPct, c: "text-assist", dot: "bg-assist" },
                  { k: "Stays human", v: r.humanPct, c: "text-ink-2", dot: "bg-[#c9ccd3]" },
                ].map((x) => (
                  <div key={x.k}>
                    <dt className="flex items-start gap-1.5 text-[.75rem] leading-snug text-ink-2">
                      <span aria-hidden="true" className={`mt-[5px] size-1.5 shrink-0 rounded-full ${x.dot}`} />{x.k}
                    </dt>
                    <dd className={`display mt-1 text-[1.75rem] leading-none ${x.c}`}><AnimatedNumber value={x.v * 100} format={(v) => `${Math.round(v)}%`} /></dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Speed */}
            <div className="mt-9 border-t border-rule pt-7">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[.875rem] font-medium">Process speed-up</h3>
                <span className="num text-[.8125rem] font-medium text-assist">Cycle time cut {r.compressionPct >= 0.99 ? `${(r.compressionPct * 100).toFixed(1)}%` : pct(r.compressionPct)}</span>
              </div>
              <div className="mt-4 space-y-2.5">
                {[
                  { label: "Today", m: r.cycleBeforeMin, cls: "bg-leak/80" },
                  { label: "With StreamFlow", m: r.cycleAfterMin, cls: "bg-assist" },
                ].map((row) => (
                  <div key={row.label} className="grid grid-cols-[7.5rem_1fr_5.5rem] items-center gap-3 text-[.8125rem]">
                    <span className="text-ink-2">{row.label}</span>
                    <span className="h-2 rounded-[1px] bg-rule-2">
                      <span className={`block h-full rounded-[1px] transition-[width] duration-200 ${row.cls}`} style={{ width: `${logW(row.m)}%` }} />
                    </span>
                    <span className="num text-right font-medium">{formatDuration(row.m)}</span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[.8125rem] text-ink-3">End-to-end cycle time, log scale. {bn.mechanism}.</p>
            </div>

            {/* Annual impact */}
            <div className="mt-9 grid gap-6 border-t border-rule pt-7 sm:grid-cols-[1fr_1.25fr]">
              <div>
                <h3 className="text-[.875rem] font-medium">Hours reclaimed per year</h3>
                <p className="display mt-2 text-[2.5rem] leading-none"><AnimatedNumber value={r.annualHoursReclaimed} format={int} /></p>
                <p className="num mt-2 text-[.8125rem] text-ink-3">≈ {r.fteEquivalent.toFixed(1)} full-time roles redeployed</p>
              </div>
              <div className="rounded-[6px] bg-auto-wash px-5 py-4">
                <h3 className="text-[.875rem] font-medium text-auto">Estimated annual revenue uplift</h3>
                <p className="display mt-2 text-[2.75rem] leading-none text-auto">
                  <AnimatedNumber key={currency} value={r.revenueUpliftUSD} format={(v) => formatMoney(v, currency)} />
                </p>
                <p className="mt-2 text-[.8125rem] text-auto/80">From faster lead, order and cash velocity</p>
              </div>
            </div>

            <details className="group mt-7 border-t border-rule pt-5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-[.875rem] font-medium [&::-webkit-details-marker]:hidden">
                How this is calculated
                <ChevronDown aria-hidden="true" className="size-4 text-ink-3 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <ul className="num mt-4 space-y-2 text-[.8125rem] leading-relaxed text-ink-2">
                <li>Automate share {pct(BOTTLENECKS[calc.bottleneck].auto)} for {bn.label.toLowerCase()}, adjusted {ind.autoAdj >= 0 ? "+" : ""}{Math.round(ind.autoAdj * 100)} pts for {ind.label}. Assist share {pct(r.assistPct)}.</li>
                <li>Hours reclaimed = {int(calc.weeklyHours)} hrs × ({pct(r.autoPct)} × {RECLAIM_AUTO} + {pct(r.assistPct)} × {RECLAIM_ASSIST}) × {WORKING_WEEKS} weeks = {int(r.annualHoursReclaimed)} hrs.</li>
                <li>Revenue uplift = hours reclaimed × {formatRate(ind.revenuePerHour, currency)} revenue velocity for {ind.label} × {BOTTLENECKS[calc.bottleneck].revenueLinkage} revenue linkage × {team.scale} scale factor ({team.label} team).</li>
                <li>Cycle times are median baselines from comparable workflows, scaled ×{ind.speedFactor} for your industry.</li>
                {currency === "INR" && <li>Converted at ₹{USD_TO_INR} = $1. Indian digit grouping (L = lakh, Cr = crore).</li>}
                <li>This is a directional estimate. The audit replaces every coefficient with your own system data.</li>
              </ul>
            </details>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a href="#book" className="btn btn-primary">Validate these numbers in an audit</a>
              <span className="text-[.8125rem] text-ink-3">Your inputs carry into the request form.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
