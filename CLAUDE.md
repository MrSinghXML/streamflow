# CLAUDE.md — StreamFlow website

This file is the permanent context lock for the StreamFlow marketing site. Read it before changing any copy, component or style. If a request conflicts with a rule here, raise it before building.

---

## 1. Brand identity

- **Name:** StreamFlow. Always capital S and capital F, one word. Never "Streamflow", "Stream Flow", "STREAMFLOW" or "SF" in UI copy.
- **What StreamFlow is:** an AI workflow audit and operational transformation firm. We study how a company actually runs, then name the exact workflows AI should **fully automate** and the ones it should **assist** (human-in-the-loop). Every recommendation is tied to cycle time and revenue.
- **Positioning line:** the analytical partner for operational velocity and revenue flow.
- **What we are not:** an agent-building platform, a no-code tool, a "transformation" slideware shop, or a vendor reseller. We are tool-agnostic and say so.

## 2. Buyer persona and gravitas

| Persona | What they need from the page in 60 seconds |
|---|---|
| CEO / Founder | Where revenue is leaking because work is slow; what it costs to find out |
| COO / VP Operations | Which workflows go first, who owns them, how risk is controlled |
| CFO (silent approver) | Defensible math, payback, no black-box assumptions |

**Tone:** McKinsey analytical rigour + Stripe/Linear engineering precision.
- Declarative, specific, numerate. Every claim either carries a number, a mechanism, or a deliverable.
- Sentence case everywhere. Plain verbs. No exclamation marks.
- Write for someone who has already sat through three AI vendor demos this quarter and was unimpressed.

## 3. Competitive teardown (Phase 1 findings, Dec 2026)

| Competitor | Category | What converts | Where it fails a CEO/CFO |
|---|---|---|---|
| **Celonis** | Process intelligence platform | Hard, third-party ROI (Forrester TEI: 383% ROI, 6-month payback); "value realized" totals; a named digital twin of operations | Enterprise-only weight; Celonis itself tells customers sustainable value takes ~18 months; platform purchase before any answer |
| **Relevance AI** | AI workforce / agent builder | Concrete agent personas (AI BDR), named-logo social proof, "teams who own the number" framing | Sells the tool, not the diagnosis: buyer must already know which workflow to automate; "AI workforce" anthropomorphism; analyst-badge soup |
| **Lindy** | No-code AI agents / assistant | Transparent self-serve price tiers; templates that start fast | Credit-based pricing makes cost hard to forecast; repositioned toward an executive-assistant product, so not an operating-model answer |
| **AE Studio (AI readiness)** | Boutique readiness assessment | Fixed 2–4 week scope; "we do the math: people, hours, frequency, cost"; ranked backlog with effort/impact | No price range, no quantified outcomes or named clients on page; jargon ("intelligence layer", "agentic"); long upsell list |
| **Productized audit sellers (Upwork/Fiverr/SMB consultancies, e.g. Peerbits, Dotsquares)** | Readiness scorecards | Clear deliverable lists, 7–8 dimension scorecards, low entry price | "Readiness score" is about the client's maturity, not money; generic jotform quizzes; stock AI imagery |
| **AI automation agencies (Morningside-style, qBotica)** | Build shops | "Stop piloting, start scaling" speaks to pilot fatigue | Hype vocabulary ("agentive", "cutting-edge", "breathe life"), dark neon templates, hours-saved as the only metric |

**Market context we design against:** the MIT NANDA finding that ~95% of generative AI pilots show no measurable P&L impact, and PwC's 2026 CEO survey where 56% of CEOs saw neither revenue gains nor cost reductions from AI. Our buyer is sceptical by default.

### Patterns that convert (adopt)
1. An interactive estimator that shows its assumptions.
2. A productized, time-boxed audit with a visible deliverable.
3. Before/after process views with latency at every step.
4. Effort × impact prioritisation, the native language of operators.

### Patterns that fail (ban)
1. Buzzword copy and anthropomorphic "AI employees".
2. Dark neon "AI template" aesthetics.
3. Black-box deliverables ("you'll get a roadmap").
4. Hours-saved as the only outcome, ignoring speed-to-revenue.

## 4. Competitive differentiation rules (copy + UX mandates)

1. **Two verbs, always separated.** Every workflow we mention is tagged **Automate** (AI runs it end-to-end, humans audit exceptions) or **Assist** (AI drafts, scores or prepares; a named human decides). Never blur them. Automate = emerald. Assist = cobalt. These colours mean nothing else on the site.
2. **Speed is the bridge to revenue.** Each recommendation states cycle time before → after, then the revenue mechanism (faster lead response, faster order release, faster cash collection). Hours saved is secondary, never the headline.
3. **Show the math.** Any number the visitor generates has a "How this is calculated" disclosure listing every coefficient. No unexplained multipliers.
4. **Show the deliverable.** The audit report is previewable and clickable on the page. Never describe it only in prose.
5. **Tool-agnostic.** Never imply we sell or resell a specific AI platform.
6. **Risk is a first-class field.** Assist recommendations name the human approver; Automate recommendations name the exception path.
7. **Benchmarks must be sourced.** Figures in `lib/content.ts` marked `// PLACEHOLDER` must be replaced with client-approved engagement data before launch. Never invent named client logos or testimonials.

## 5. Strict aesthetic bans

- No robot, brain, sparkle, magic-wand, chip or circuit icons. Lucide icons allowed only from the technical set (clock, git-branch, gauge, workflow, arrow-right-left, check, file-text, etc.).
- No purple, violet or pink. No gradient washes. No neon. No glassmorphism. No glow shadows.
- Banned words: 10x, magic, magical, revolutionize, revolutionary, game-changing, cutting-edge, supercharge, unleash, seamless, effortless, AI-powered (as an adjective on its own), digital workforce, AI employee.
- No bounce, elastic, spring-overshoot or wobble easing. No parallax for decoration. No per-section fade-up entrance animations.
- No all-caps tracked eyebrow labels. No "→" glyphs appended to buttons. No middle-dot meta strings.

## 6. Design system (locked)

| Token | Value | Use |
|---|---|---|
| `paper` | `#FAF9F6` | Page background (warm alabaster) |
| `ink` | `#111315` | Primary text, primary buttons |
| `ink-2` | `#4A4F57` | Secondary text |
| `ink-3` | `#7A808A` | Tertiary text, axis labels |
| `rule` | `#E2E4E9` | Hairline borders |
| `panel` | `#FFFFFF` | Raised data surfaces |
| `auto` | `#0F766E` (text) / `#059669` (marks) | Automate, positive ROI |
| `assist` | `#1D4ED8` | Assist, speed metrics |
| `leak` | `#B45309` | Manual latency / revenue leakage only |

- **Type:** Newsreader (variable, optical sizing) for headlines and large figures; Inter (variable) for UI and body. `tabular-nums` on every financial, time and percentage figure (utility class `.num`).
- **Radius:** 4px controls, 8px panels. Nothing pill-shaped except toggles.
- **Motion:** 120–220ms, `cubic-bezier(0.2, 0, 0, 1)`; no overshoot. One orchestrated scroll moment (the pipeline visualizer, GSAP ScrollTrigger). Everything else motion is a response to user input. Respect `prefers-reduced-motion`.
- **Signature element:** the pinned Manual vs StreamFlow pipeline. Keep everything around it quiet.

## 7. Engineering

- Next.js (App Router) + TypeScript + Tailwind v4 + Lucide + GSAP/ScrollTrigger. Charts are hand-built SVG (no chart library needed; Recharts allowed if a chart needs it).
- Fonts are self-hosted via `@fontsource-variable/*` (no runtime Google Fonts request).
- All ROI logic lives in `lib/model.ts` as pure functions. Currency math is computed in USD and converted once at render via `USD_TO_INR`; INR uses Indian digit grouping (lakh/crore).
- Accessibility floor: every interactive element reachable by keyboard with a visible focus ring; tabs follow the WAI-ARIA tabs pattern; form errors are announced; no layout shift from number changes (tabular figures, fixed-width containers).
- `next.config.ts` uses `output: "export"` so the site can be hosted statically.
