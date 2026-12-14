"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";
import {
  BOTTLENECKS, INDUSTRIES, TEAM_SIZES, compute, formatDuration, formatMoney, int, pct,
  type BottleneckKey, type IndustryKey, type TeamKey,
} from "@/lib/model";
import { useStore } from "@/lib/store";

const TOOLS = ["Salesforce", "HubSpot", "Zoho", "Zendesk", "Intercom", "Freshdesk", "NetSuite", "SAP", "Tally", "QuickBooks", "Slack", "Microsoft 365", "Google Workspace", "Custom ERP"];
const SCOPES = [
  { id: "one", label: "One department", detail: "3 weeks, 8–15 workflows" },
  { id: "multi", label: "Two or three departments", detail: "4–5 weeks, 20–35 workflows" },
  { id: "company", label: "Company-wide", detail: "6 weeks, full opportunity register" },
] as const;
const STEPS = ["Company and bottleneck", "Team scale and tools", "Contact and audit scope"];

interface Form {
  company: string; website: string; industry: IndustryKey; bottleneck: BottleneckKey;
  team: TeamKey; tools: string[]; weeklyHours: number;
  name: string; role: string; email: string; scope: string; timing: string;
}
type Errors = Partial<Record<keyof Form, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URL_RE = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/i;

function validate(step: number, f: Form): Errors {
  const e: Errors = {};
  if (step === 0) {
    if (!f.company.trim()) e.company = "Enter your company name.";
    if (f.website.trim() && !URL_RE.test(f.website.trim())) e.website = "Enter a domain like acme.com, or leave this blank.";
  }
  if (step === 1) {
    if (f.tools.length === 0) e.tools = "Select at least one system your team works in.";
    if (!(f.weeklyHours > 0)) e.weeklyHours = "Enter an estimate above zero. A rough figure is fine.";
  }
  if (step === 2) {
    if (!f.name.trim()) e.name = "Enter your full name.";
    if (!f.role.trim()) e.role = "Enter your role so we can match the right lead.";
    if (!EMAIL.test(f.email.trim())) e.email = "Enter a valid work email, like name@company.com.";
    if (!f.scope) e.scope = "Choose an audit scope.";
  }
  return e;
}

export function Intake() {
  const { calc, calcTouched, currency } = useStore();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [f, setF] = useState<Form>({
    company: "", website: "", industry: calc.industry, bottleneck: calc.bottleneck, team: calc.team,
    tools: [], weeklyHours: calc.weeklyHours, name: "", role: "", email: "", scope: "one", timing: "This quarter",
  });
  const [prefillLocked, setLocked] = useState(false);
  const headRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Carry calculator inputs into the form until the visitor edits those fields here.
  useEffect(() => {
    if (prefillLocked) return;
    setF((p) => ({ ...p, industry: calc.industry, bottleneck: calc.bottleneck, team: calc.team, weeklyHours: calc.weeklyHours }));
  }, [calc, prefillLocked]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    if (["industry", "bottleneck", "team", "weeklyHours"].includes(k)) setLocked(true);
    setF((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const focusFirstError = (e: Errors) => {
    const first = Object.keys(e)[0];
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus());
  };

  const next = () => {
    const e = validate(step, f);
    setErrors(e);
    if (Object.keys(e).length) return focusFirstError(e);
    if (step < 2) { setStep(step + 1); requestAnimationFrame(() => headRef.current?.focus()); }
    else {
      // TODO: POST the brief to your CRM / scheduling endpoint here.
      setDone(true);
      requestAnimationFrame(() => headRef.current?.focus());
    }
  };

  const est = compute({ industry: f.industry, bottleneck: f.bottleneck, team: f.team, weeklyHours: f.weeklyHours });
  const scope = SCOPES.find((s) => s.id === f.scope)!;

  return (
    <section id="book" className="scroll-mt-16 border-t border-rule py-24 md:py-32">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div className="sec-head lg:pt-2">
          <h2 className="display">Request your custom StreamFlow audit</h2>
          <p>
            Three short steps, about two minutes. We use your answers to scope the audit before the first call, so the call
            is about your workflows rather than our process.
          </p>
          <ul className="mt-8 space-y-3 text-[.9375rem] text-ink-2">
            {["Fixed scope and fixed fee, agreed before work starts", "Tool-agnostic: we do not resell AI platforms", "You keep the full opportunity register and the model behind it"].map((t) => (
              <li key={t} className="flex gap-3"><Check aria-hidden="true" className="mt-[3px] size-4 shrink-0 text-auto" strokeWidth={2} />{t}</li>
            ))}
          </ul>
          {calcTouched && !done && (
            <p className="mt-8 rounded-[6px] border border-rule bg-white px-4 py-3 text-[.8125rem] leading-relaxed text-ink-2">
              Your calculator inputs ({INDUSTRIES[f.industry].label}, {BOTTLENECKS[f.bottleneck].label.toLowerCase()}, {int(f.weeklyHours)} hrs a week) are already filled in.
            </p>
          )}
        </div>

        <div className="rounded-[8px] border border-rule bg-panel">
          {!done ? (
            <form ref={formRef} noValidate onSubmit={(e) => { e.preventDefault(); next(); }}>
              <ol className="grid grid-cols-3 border-b border-rule" aria-label="Progress">
                {STEPS.map((s, i) => (
                  <li key={s} aria-current={i === step ? "step" : undefined}
                    className={`relative px-4 py-3.5 text-[.8125rem] md:px-5 ${i ? "border-l border-rule" : ""} ${i === step ? "text-ink" : i < step ? "text-ink-2" : "text-ink-3"}`}>
                    <span className={`absolute inset-x-0 top-0 h-0.5 ${i <= step ? "bg-ink" : "bg-transparent"}`} />
                    <span className="num block font-medium">Step {i + 1}{i < step && <span className="sr-only">, complete</span>}</span>
                    <span className="mt-0.5 hidden leading-snug sm:block">{s}</span>
                  </li>
                ))}
              </ol>

              <div className="p-6 md:p-8">
                <h3 ref={headRef} tabIndex={-1} className="text-[1.125rem] font-medium outline-none">{STEPS[step]}</h3>
                <p className="sr-only" aria-live="assertive">
                  {Object.values(errors).filter(Boolean).length ? `${Object.values(errors).filter(Boolean).length} fields need attention.` : ""}
                </p>

                {step === 0 && (
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <Field label="Company name" error={errors.company} name="company">
                      {(p) => <input {...p} className="field" autoComplete="organization" value={f.company} onChange={(e) => set("company", e.target.value)} />}
                    </Field>
                    <Field label="Website" optional error={errors.website} name="website">
                      {(p) => <input {...p} className="field" inputMode="url" autoComplete="url" placeholder="acme.com" value={f.website} onChange={(e) => set("website", e.target.value)} />}
                    </Field>
                    <Field label="Industry" name="industry" className="sm:col-span-2">
                      {(p) => (
                        <div className="relative">
                          <select {...p} className="field appearance-none pr-9" value={f.industry} onChange={(e) => set("industry", e.target.value as IndustryKey)}>
                            {Object.entries(INDUSTRIES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                          </select>
                          <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-3" />
                        </div>
                      )}
                    </Field>
                    <fieldset className="sm:col-span-2">
                      <legend className="text-[.875rem] font-medium">Primary bottleneck</legend>
                      <div className="mt-2 grid gap-2 sm:grid-cols-2">
                        {Object.entries(BOTTLENECKS).map(([k, v]) => (
                          <Choice key={k} name="bottleneck" checked={f.bottleneck === k} onChange={() => set("bottleneck", k as BottleneckKey)} label={v.label} />
                        ))}
                      </div>
                    </fieldset>
                  </div>
                )}

                {step === 1 && (
                  <div className="mt-6 space-y-6">
                    <fieldset>
                      <legend className="text-[.875rem] font-medium">Team size</legend>
                      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {Object.entries(TEAM_SIZES).map(([k, v]) => (
                          <Choice key={k} name="team" checked={f.team === k} onChange={() => set("team", k as TeamKey)} label={`${v.label} people`} />
                        ))}
                      </div>
                    </fieldset>
                    <fieldset aria-describedby={errors.tools ? "tools-err" : undefined}>
                      <legend className="text-[.875rem] font-medium">Systems your team works in</legend>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {TOOLS.map((t, i) => {
                          const on = f.tools.includes(t);
                          return (
                            <label key={t} className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[4px] border px-3 text-[.8125rem] transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-assist ${on ? "border-ink bg-ink text-paper" : "border-rule text-ink-2 hover:border-[#c4c8cf] hover:text-ink"}`}>
                              <input type="checkbox" className="sr-only" checked={on} data-field={i === 0 ? "tools" : undefined}
                                onChange={() => set("tools", on ? f.tools.filter((x) => x !== t) : [...f.tools, t])} />
                              {on && <Check aria-hidden="true" className="size-3.5" strokeWidth={2.2} />}{t}
                            </label>
                          );
                        })}
                      </div>
                      {errors.tools && <p id="tools-err" className="mt-2 text-[.8125rem] text-[#b42318]">{errors.tools}</p>}
                    </fieldset>
                    <Field label="Weekly manual hours in the bottleneck area" error={errors.weeklyHours} name="weeklyHours" hint="Rough is fine. We measure it properly in week one.">
                      {(p) => <input {...p} type="number" inputMode="numeric" min={0} className="field num max-w-[10rem]" value={f.weeklyHours || ""} onChange={(e) => set("weeklyHours", Number(e.target.value))} />}
                    </Field>
                  </div>
                )}

                {step === 2 && (
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" error={errors.name} name="name">
                      {(p) => <input {...p} className="field" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} />}
                    </Field>
                    <Field label="Role" error={errors.role} name="role">
                      {(p) => <input {...p} className="field" autoComplete="organization-title" placeholder="COO" value={f.role} onChange={(e) => set("role", e.target.value)} />}
                    </Field>
                    <Field label="Work email" error={errors.email} name="email" className="sm:col-span-2">
                      {(p) => <input {...p} type="email" className="field" autoComplete="email" spellCheck={false} value={f.email} onChange={(e) => set("email", e.target.value)} />}
                    </Field>
                    <fieldset className="sm:col-span-2">
                      <legend className="text-[.875rem] font-medium">Audit scope</legend>
                      <div className="mt-2 grid gap-2 sm:grid-cols-3">
                        {SCOPES.map((s) => (
                          <Choice key={s.id} name="scope" checked={f.scope === s.id} onChange={() => set("scope", s.id)} label={s.label} detail={s.detail} />
                        ))}
                      </div>
                    </fieldset>
                    <Field label="Preferred start" name="timing" className="sm:col-span-2">
                      {(p) => (
                        <div className="relative max-w-[16rem]">
                          <select {...p} className="field appearance-none pr-9" value={f.timing} onChange={(e) => set("timing", e.target.value)}>
                            {["This month", "This quarter", "Next quarter", "Exploring for now"].map((t) => <option key={t}>{t}</option>)}
                          </select>
                          <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-3" />
                        </div>
                      )}
                    </Field>
                  </div>
                )}

                <div className="mt-8 flex items-center justify-between gap-3 border-t border-rule pt-6">
                  {step > 0 ? (
                    <button type="button" className="btn btn-secondary" onClick={() => { setErrors({}); setStep(step - 1); }}>Back</button>
                  ) : <span className="text-[.8125rem] text-ink-3">No commitment. Fixed fee quoted after scoping.</span>}
                  <button type="submit" className="btn btn-primary">{step < 2 ? "Continue" : "Request audit"}</button>
                </div>
              </div>
            </form>
          ) : (
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-2.5 text-auto">
                <span className="grid size-6 place-items-center rounded-full bg-auto-wash"><Check aria-hidden="true" className="size-3.5" strokeWidth={2.4} /></span>
                <span className="text-[.875rem] font-medium">Audit requested</span>
              </div>
              <h3 ref={headRef} tabIndex={-1} className="display mt-4 text-[2rem] leading-tight outline-none">
                Your audit brief for {f.company.trim()}
              </h3>
              <p className="mt-3 text-[.9375rem] leading-relaxed text-ink-2">
                We sent a copy to {f.email.trim()}. A StreamFlow lead will reply within one business day with two scoping call times.
              </p>

              <dl className="mt-7 grid gap-x-6 gap-y-4 border-y border-rule py-5 text-[.875rem] sm:grid-cols-2">
                <Row k="Scope" v={`${scope.label}, ${scope.detail}`} />
                <Row k="Starting with" v={BOTTLENECKS[f.bottleneck].label} />
                <Row k="Industry and team" v={`${INDUSTRIES[f.industry].label}, ${TEAM_SIZES[f.team].label} people`} />
                <Row k="Systems in scope" v={f.tools.join(", ")} />
              </dl>

              <h4 className="mt-7 text-[.875rem] font-medium">Pre-audit estimate</h4>
              <dl className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <Stat k="Automate / Assist" v={`${pct(est.autoPct)} / ${pct(est.assistPct)}`} />
                <Stat k="Cycle time" v={`${formatDuration(est.cycleBeforeMin)} to ${formatDuration(est.cycleAfterMin)}`} small />
                <Stat k="Hours reclaimed a year" v={int(est.annualHoursReclaimed)} />
                <Stat k="Revenue uplift a year" v={formatMoney(est.revenueUpliftUSD, currency)} accent />
              </dl>

              <h4 className="mt-8 text-[.875rem] font-medium">What happens next</h4>
              <ol className="mt-3 space-y-3 text-[.875rem] text-ink-2">
                {[
                  "Scoping call, 30 minutes: we confirm the workflows and the systems we need read access to.",
                  "Fixed-fee proposal within two business days of the call.",
                  "Audit kickoff: week one is process shadowing and system data extraction.",
                ].map((t, i) => (
                  <li key={t} className="grid grid-cols-[1.5rem_1fr] gap-2"><span className="num text-ink-3">{i + 1}</span>{t}</li>
                ))}
              </ol>

              <button type="button" className="btn btn-secondary mt-8" onClick={() => { setDone(false); setStep(0); }}>Edit request</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

type FieldProps = { id: string; "data-field": string; "aria-invalid"?: boolean; "aria-describedby"?: string };

function Field({ label, name, error, hint, optional, className = "", children }: {
  label: string; name: string; error?: string; hint?: string; optional?: boolean; className?: string; children: (p: FieldProps) => ReactNode;
}) {
  const id = useId();
  const describedBy = [error ? `${id}-err` : "", hint ? `${id}-hint` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="text-[.875rem] font-medium">
        {label}{optional && <span className="font-normal text-ink-3"> (optional)</span>}
      </label>
      <div className="mt-2">{children({ id, "data-field": name, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}</div>
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-[.8125rem] text-ink-3">{hint}</p>}
      {error && <p id={`${id}-err`} className="mt-1.5 text-[.8125rem] text-[#b42318]">{error}</p>}
    </div>
  );
}

function Choice({ name, checked, onChange, label, detail }: { name: string; checked: boolean; onChange: () => void; label: string; detail?: string }) {
  return (
    <label className={`flex cursor-pointer items-start gap-3 rounded-[5px] border px-3.5 py-3 text-[.875rem] leading-snug transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-assist ${checked ? "border-ink bg-white" : "border-rule hover:border-[#c4c8cf]"}`}>
      <input type="radio" name={name} checked={checked} onChange={onChange} className="sr-only" />
      <span aria-hidden="true" className={`mt-[3px] grid size-3.5 shrink-0 place-items-center rounded-full border ${checked ? "border-ink" : "border-[#b4b9c2]"}`}>
        {checked && <span className="size-1.5 rounded-full bg-ink" />}
      </span>
      <span>
        <span className={`num ${checked ? "font-medium" : "text-ink-2"}`}>{label}</span>
        {detail && <span className="num mt-0.5 block text-[.75rem] text-ink-3">{detail}</span>}
      </span>
    </label>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (<div><dt className="text-[.75rem] text-ink-3">{k}</dt><dd className="mt-0.5">{v}</dd></div>);
}

function Stat({ k, v, accent, small }: { k: string; v: string; accent?: boolean; small?: boolean }) {
  return (
    <div>
      <dt className="text-[.75rem] leading-snug text-ink-3">{k}</dt>
      <dd className={`num mt-1 font-semibold ${small ? "text-[.875rem]" : "text-[1.05rem]"} ${accent ? "text-auto" : ""}`}>{v}</dd>
    </div>
  );
}
