/**
 * StreamFlow AI Opportunity & Revenue Impact model.
 * Pure functions. All money is computed in USD and converted once at render.
 * Every coefficient below is surfaced in the calculator's "How this is calculated" panel.
 */

export const USD_TO_INR = 95; // Reference rate, Dec 2026. Update before launch.

export type Currency = "USD" | "INR";

export const INDUSTRIES = {
  saas: { label: "B2B SaaS", revenuePerHour: 95, autoAdj: 0.04, speedFactor: 1.0 },
  ecom: { label: "E-commerce / D2C", revenuePerHour: 60, autoAdj: 0.06, speedFactor: 0.8 },
  finserv: { label: "Financial services", revenuePerHour: 120, autoAdj: -0.06, speedFactor: 1.25 },
  logistics: { label: "Logistics & supply chain", revenuePerHour: 55, autoAdj: 0.02, speedFactor: 1.1 },
  agency: { label: "Agencies / professional services", revenuePerHour: 80, autoAdj: -0.02, speedFactor: 0.9 },
} as const;

export const BOTTLENECKS = {
  sales: {
    label: "Sales & lead response",
    auto: 0.48, assist: 0.37,
    cycleBeforeMin: 42 * 60, cycleAfterMin: 9,
    revenueLinkage: 1.0,
    mechanism: "Faster first response lifts lead-to-meeting conversion",
  },
  support: {
    label: "Customer support",
    auto: 0.42, assist: 0.41,
    cycleBeforeMin: 26 * 60, cycleAfterMin: 150,
    revenueLinkage: 0.45,
    mechanism: "Faster resolution protects renewals and expansion",
  },
  ops: {
    label: "Operations & data entry",
    auto: 0.63, assist: 0.24,
    cycleBeforeMin: 3.5 * 24 * 60, cycleAfterMin: 40,
    revenueLinkage: 0.35,
    mechanism: "Faster order release shortens time to invoice",
  },
  finance: {
    label: "Finance & compliance",
    auto: 0.39, assist: 0.44,
    cycleBeforeMin: 9 * 24 * 60, cycleAfterMin: 1.5 * 24 * 60,
    revenueLinkage: 0.25,
    mechanism: "Faster close and collections release working capital",
  },
} as const;

export const TEAM_SIZES = {
  s: { label: "10–50", headcount: 30, scale: 0.9 },
  m: { label: "51–200", headcount: 120, scale: 1.0 },
  l: { label: "201–1,000", headcount: 500, scale: 1.12 },
  xl: { label: "1,000+", headcount: 1500, scale: 1.25 },
} as const;

export type IndustryKey = keyof typeof INDUSTRIES;
export type BottleneckKey = keyof typeof BOTTLENECKS;
export type TeamKey = keyof typeof TEAM_SIZES;

/** Share of automated / assisted time actually returned to the team. */
export const RECLAIM_AUTO = 0.85;
export const RECLAIM_ASSIST = 0.4;
export const WORKING_WEEKS = 48;

export interface Inputs {
  industry: IndustryKey;
  team: TeamKey;
  bottleneck: BottleneckKey;
  weeklyHours: number;
}

export interface Result {
  autoPct: number;
  assistPct: number;
  humanPct: number;
  cycleBeforeMin: number;
  cycleAfterMin: number;
  compressionPct: number;
  weeklyHoursReclaimed: number;
  annualHoursReclaimed: number;
  revenueUpliftUSD: number;
  fteEquivalent: number;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function compute(i: Inputs): Result {
  const ind = INDUSTRIES[i.industry];
  const bn = BOTTLENECKS[i.bottleneck];
  const team = TEAM_SIZES[i.team];

  const autoPct = clamp(bn.auto + ind.autoAdj, 0.1, 0.8);
  const assistPct = clamp(bn.assist, 0.1, 1 - autoPct - 0.05);
  const humanPct = Math.max(0, 1 - autoPct - assistPct);

  const cycleBeforeMin = bn.cycleBeforeMin * ind.speedFactor;
  const cycleAfterMin = bn.cycleAfterMin * ind.speedFactor;
  const compressionPct = 1 - cycleAfterMin / cycleBeforeMin;

  const hours = Math.max(0, i.weeklyHours);
  const weeklyHoursReclaimed = hours * (autoPct * RECLAIM_AUTO + assistPct * RECLAIM_ASSIST);
  const annualHoursReclaimed = weeklyHoursReclaimed * WORKING_WEEKS;

  const revenueUpliftUSD = annualHoursReclaimed * ind.revenuePerHour * bn.revenueLinkage * team.scale;
  const fteEquivalent = annualHoursReclaimed / (40 * WORKING_WEEKS);

  return {
    autoPct, assistPct, humanPct,
    cycleBeforeMin, cycleAfterMin, compressionPct,
    weeklyHoursReclaimed, annualHoursReclaimed, revenueUpliftUSD, fteEquivalent,
  };
}

/** Formats a USD amount in the chosen currency, compact for large values. */
export function formatMoney(usd: number, currency: Currency, compact = true): string {
  if (currency === "INR") {
    const inr = usd * USD_TO_INR;
    if (compact && inr >= 1e7) return `₹${(inr / 1e7).toFixed(2)} Cr`;
    if (compact && inr >= 1e5) return `₹${(inr / 1e5).toFixed(1)} L`;
    return `₹${Math.round(inr).toLocaleString("en-IN")}`;
  }
  if (compact && usd >= 1e6) return `$${(usd / 1e6).toFixed(2)}M`;
  if (compact && usd >= 1e4) return `$${Math.round(usd / 1e3).toLocaleString("en-US")}K`;
  return `$${Math.round(usd).toLocaleString("en-US")}`;
}

export function formatRate(usdPerHour: number, currency: Currency): string {
  return currency === "INR"
    ? `₹${Math.round(usdPerHour * USD_TO_INR).toLocaleString("en-IN")}/hr`
    : `$${usdPerHour}/hr`;
}

export function formatDuration(min: number): string {
  if (min < 60) return `${Math.round(min)} min`;
  const h = min / 60;
  if (h < 48) return `${h < 10 ? h.toFixed(1).replace(/\.0$/, "") : Math.round(h)} hrs`;
  const d = h / 24;
  return `${d < 10 ? d.toFixed(1).replace(/\.0$/, "") : Math.round(d)} days`;
}

export const pct = (v: number) => `${Math.round(v * 100)}%`;
export const int = (v: number) => Math.round(v).toLocaleString("en-US");
