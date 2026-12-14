"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AI_STAGES, MANUAL_STEPS } from "@/lib/content";
import { formatDuration } from "@/lib/model";
import { ModeTag } from "./primitives";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MAX_LAT = Math.max(...MANUAL_STEPS.map((s) => s.latencyMin));
const TOTAL_MANUAL = MANUAL_STEPS.reduce((s, x) => s + x.latencyMin, 0);
const TOTAL_AI = AI_STAGES.reduce((s, x) => s + x.latencyMin, 0);
const TOTAL_LEAK = MANUAL_STEPS.reduce((s, x) => s + x.leakPct, 0);

export function Pipeline() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<number>(MANUAL_STEPS.length); // static fallback shows the full comparison
  const [scrubbing, setScrubbing] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)", () => {
        setScrubbing(true);
        setStep(0);
        let last = 0;
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top top+=64",
          end: "+=2400",
          pin: true,
          scrub: 0.2,
          onUpdate: (self) => {
            const s = Math.min(MANUAL_STEPS.length, Math.floor(self.progress * (MANUAL_STEPS.length + 0.999)));
            if (s !== last) { last = s; setStep(s); }
            if (bar.current) gsap.set(bar.current, { scaleX: self.progress });
          },
        });
        return () => { st.kill(); setScrubbing(false); setStep(MANUAL_STEPS.length); };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const passed = MANUAL_STEPS.slice(0, step);
  const manualElapsed = passed.reduce((s, x) => s + x.latencyMin, 0);
  const activeStages = new Set<number>(passed.map((p) => p.stage));
  const aiElapsed = AI_STAGES.reduce((s, x, i) => s + (activeStages.has(i) ? x.latencyMin : 0), 0);
  const leakPlugged = passed.reduce((s, x) => s + x.leakPct, 0);

  return (
    <section id="how-it-works" className="scroll-mt-16 border-t border-rule bg-[#F4F3EF]">
      <div className="wrap pt-24 md:pt-32">
        <div className="sec-head">
          <h2 className="display">Eight manual handoffs become three governed stages</h2>
          <p>
            An illustrative B2B lead-to-proposal workflow, step by step. Each manual handoff adds waiting time and loses
            a share of the pipeline. Scroll to see where each one goes in the StreamFlow redesign, and which stages AI runs
            outright versus assists.
          </p>
        </div>
      </div>

      <div ref={root} className="lg:flex lg:min-h-[calc(100vh-64px)] lg:items-center">
        <div className="wrap py-12 lg:py-5">
          <div className="overflow-hidden rounded-[8px] border border-rule bg-panel">
            {/* Counters */}
            <dl className="grid grid-cols-1 border-b border-rule sm:grid-cols-3">
              <div className="px-6 py-3.5 sm:border-r sm:border-rule">
                <dt className="text-[.8125rem] text-ink-2">Manual elapsed</dt>
                <dd className="display num mt-1 text-[1.75rem] leading-none text-leak">{formatDuration(scrubbing ? manualElapsed : TOTAL_MANUAL)}</dd>
              </div>
              <div className="border-t border-rule px-6 py-3.5 sm:border-r sm:border-t-0">
                <dt className="text-[.8125rem] text-ink-2">StreamFlow elapsed</dt>
                <dd className="display num mt-1 text-[1.75rem] leading-none text-assist">{formatDuration(scrubbing ? aiElapsed : TOTAL_AI)}</dd>
              </div>
              <div className="border-t border-rule px-6 py-3.5 sm:border-t-0">
                <dt className="text-[.8125rem] text-ink-2">Pipeline leakage plugged</dt>
                <dd className="display num mt-1 text-[1.75rem] leading-none text-auto">{scrubbing ? leakPlugged : TOTAL_LEAK}%</dd>
              </div>
            </dl>
            <div className="h-px bg-rule-2">
              <div ref={bar} className="h-px origin-left bg-ink" style={{ transform: scrubbing ? "scaleX(0)" : "scaleX(1)" }} />
            </div>

            <div className="grid lg:grid-cols-[1.3fr_1fr]">
              {/* Manual */}
              <div className="border-b border-rule p-5 md:p-6 lg:border-b-0 lg:border-r">
                <h3 className="flex items-baseline justify-between text-[.875rem] font-medium">
                  Today: manual workflow
                  <span className="num font-normal text-ink-3">{formatDuration(TOTAL_MANUAL)} end to end</span>
                </h3>
                <ol className="mt-3">
                  {MANUAL_STEPS.map((s, i) => {
                    const done = i < step;
                    const current = scrubbing && i === step - 1;
                    return (
                      <li
                        key={s.name}
                        className={`grid grid-cols-[1.5rem_1fr_4.75rem] items-start gap-3 rounded-[4px] px-2 py-[7px] transition-colors duration-200 ${current ? "bg-leak-wash" : ""} ${done ? "" : "opacity-45"}`}
                      >
                        <span className="num pt-[1px] text-[.8125rem] text-ink-3">{i + 1}</span>
                        <div className="min-w-0">
                          <div className="text-[.875rem] font-medium leading-snug">{s.name}</div>
                          <div className="mt-0.5 text-[.75rem] leading-snug">
                            {done ? (
                              <>
                                <span className="text-ink-3">Moves into stage {s.stage + 1}, </span>
                                <span className={AI_STAGES[s.stage].mode === "automate" ? "text-auto" : "text-assist"}>{AI_STAGES[s.stage].name.toLowerCase()}</span>
                              </>
                            ) : (
                              <span className="text-ink-3">{s.detail}</span>
                            )}
                          </div>
                          <div className="mt-1.5 h-1 w-full rounded-[1px] bg-rule-2">
                            <div className="h-full rounded-[1px] bg-leak/70" style={{ width: `${(s.latencyMin / MAX_LAT) * 100}%` }} />
                          </div>
                        </div>
                        <div className="num text-right text-[.8125rem]">
                          <div className="font-medium">{formatDuration(s.latencyMin)}</div>
                          <div className="text-[.75rem] text-leak">−{s.leakPct}% pipeline</div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* StreamFlow */}
              <div className="p-5 md:p-6">
                <h3 className="flex items-baseline justify-between text-[.875rem] font-medium">
                  StreamFlow redesign
                  <span className="num font-normal text-ink-3">{formatDuration(TOTAL_AI)} end to end</span>
                </h3>
                <ol className="relative mt-4 space-y-3">
                  {AI_STAGES.map((st, i) => {
                    const on = activeStages.has(i);
                    const absorbed = MANUAL_STEPS.map((m, j) => (m.stage === i ? j + 1 : 0)).filter(Boolean);
                    return (
                      <li
                        key={st.name}
                        className={`rounded-[6px] border p-3.5 transition-[border-color,opacity] duration-200 ${on ? (st.mode === "automate" ? "border-auto/40" : "border-assist/40") : "border-rule opacity-50"}`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <span className="num text-[.8125rem] text-ink-3">{i + 1}</span>
                            <span className="text-[.9375rem] font-medium">{st.name}</span>
                          </div>
                          <ModeTag mode={st.mode} />
                        </div>
                        <p className="mt-2 text-[.8125rem] leading-relaxed text-ink-2">{st.detail}</p>
                        <div className="num mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[.75rem]">
                          <span className="text-ink-3">Replaces steps {absorbed.join(", ")}</span>
                          <span className={`font-medium ${st.mode === "automate" ? "text-auto" : "text-assist"}`}>{formatDuration(st.latencyMin)}</span>
                        </div>
                        <div className="mt-2 border-t border-rule-2 pt-2 text-[.75rem] text-ink-3">{st.control}</div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
          {scrubbing && (
            <p className="mt-3 text-[.8125rem] text-ink-3" aria-hidden="true">Keep scrolling to step through all eight handoffs.</p>
          )}
        </div>
      </div>
      <div className="h-12 lg:h-24" />
    </section>
  );
}
