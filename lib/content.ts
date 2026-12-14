// Site content. Numbers marked PLACEHOLDER must be replaced with client-approved
// engagement data before launch (see CLAUDE.md §4 rule 7).

export type Mode = "automate" | "assist";

/* ---------- Hero benchmark strip (PLACEHOLDER values) ---------- */
export const BENCHMARKS = [
  { value: "71%", label: "Median cycle-time compression on audited workflows", note: "PLACEHOLDER" },
  { value: "58 / 42", label: "Automate vs Assist split across recommendations", note: "PLACEHOLDER" },
  { value: "19 days", label: "Median time from audit sign-off to first workflow live", note: "PLACEHOLDER" },
  { value: "3 weeks", label: "Fixed audit duration, one department or company-wide", note: "Scope" },
];

/* ---------- Pipeline visualizer: illustrative B2B lead-to-proposal workflow ---------- */
export const MANUAL_STEPS: { name: string; detail: string; latencyMin: number; leakPct: number; stage: number }[] = [
  { name: "Inbound form lands in a shared inbox", detail: "Checked twice a day by whoever is free", latencyMin: 210, leakPct: 6, stage: 0 },
  { name: "Lead re-keyed into the CRM", detail: "Copy-paste from email, fields often incomplete", latencyMin: 120, leakPct: 1, stage: 0 },
  { name: "Manual research on company and buyer", detail: "Website, LinkedIn, funding news, by hand", latencyMin: 360, leakPct: 2, stage: 0 },
  { name: "Owner assigned in the weekly territory sheet", detail: "Waits for Monday pipeline review", latencyMin: 1080, leakPct: 7, stage: 1 },
  { name: "Qualification email written from scratch", detail: "Rep drafts, edits, sends", latencyMin: 240, leakPct: 3, stage: 2 },
  { name: "Discovery call scheduled over email", detail: "Average 4.2 messages to agree a time", latencyMin: 1560, leakPct: 9, stage: 1 },
  { name: "Call notes typed into the CRM", detail: "Often a day late, often partial", latencyMin: 180, leakPct: 1, stage: 2 },
  { name: "Proposal assembled from old decks", detail: "Pricing checked with finance by Slack", latencyMin: 1800, leakPct: 5, stage: 2 },
];

export const AI_STAGES = [
  {
    name: "Capture and enrich",
    mode: "automate" as Mode,
    detail: "Form, email and chat leads are parsed, de-duplicated, enriched and written to the CRM the moment they arrive.",
    latencyMin: 2,
    control: "Exceptions: unmatched domains go to a review queue",
  },
  {
    name: "Score, route and book",
    mode: "automate" as Mode,
    detail: "Leads are scored against your closed-won history, routed to the right owner and offered live calendar slots.",
    latencyMin: 6,
    control: "Exceptions: strategic accounts route to a named AE",
  },
  {
    name: "Qualify and propose",
    mode: "assist" as Mode,
    detail: "AI drafts the follow-up, logs call notes and assembles a priced proposal. The account executive edits and sends.",
    latencyMin: 180,
    control: "Approver: account executive; pricing over threshold to finance",
  },
];

/* ---------- Sample audit report (fictional company) ---------- */
export interface AuditItem {
  id: string;
  name: string;
  dept: string;
  mode: Mode;
  effort: number; // 1 (easy) – 10 (hard)
  impact: number; // 1 – 10, revenue + speed
  before: string;
  after: string;
  annualUSD: number;
  wave: 1 | 2 | 3;
  owner: string;
  control: string;
  rationale: string;
}

export const AUDIT_COMPANY = "Halden Freight, a fictional 240-person logistics company";

export const AUDIT_ITEMS: AuditItem[] = [
  { id: "W01", name: "Quote request intake and pricing", dept: "Sales", mode: "automate", effort: 3, impact: 9, before: "26 hrs", after: "11 min", annualUSD: 1_240_000, wave: 1, owner: "VP Sales", control: "Quotes above $40K route to pricing desk", rationale: "62% of lost quotes went to a competitor who replied same day. Pricing rules are already codified in a spreadsheet." },
  { id: "W02", name: "Shipment exception triage", dept: "Operations", mode: "assist", effort: 5, impact: 8, before: "6.5 hrs", after: "35 min", annualUSD: 610_000, wave: 1, owner: "Head of Operations", control: "Dispatcher approves every reroute", rationale: "Exceptions are judgement calls with customer impact. AI ranks, drafts the reroute and the customer message; dispatcher decides." },
  { id: "W03", name: "Proof-of-delivery to invoice", dept: "Finance", mode: "automate", effort: 2, impact: 7, before: "4.1 days", after: "2 hrs", annualUSD: 380_000, wave: 1, owner: "Controller", control: "Mismatched PODs held for AR review", rationale: "Invoice is raised only after a clerk matches POD images to orders. Matching is deterministic in 91% of cases." },
  { id: "W04", name: "Carrier onboarding and compliance checks", dept: "Operations", mode: "automate", effort: 4, impact: 5, before: "9 days", after: "1 day", annualUSD: 140_000, wave: 2, owner: "Carrier Manager", control: "Failed insurance checks block activation", rationale: "Document checks against fixed criteria; capacity is constrained in peak season by onboarding backlog." },
  { id: "W05", name: "Customer status enquiries", dept: "Customer", mode: "automate", effort: 3, impact: 6, before: "3 hrs", after: "Instant", annualUSD: 210_000, wave: 1, owner: "CX Lead", control: "Escalates on delay over 24 hrs or negative sentiment", rationale: "71% of inbound tickets ask where a shipment is. Tracking data already exists in the TMS." },
  { id: "W06", name: "Renewal risk review", dept: "Customer", mode: "assist", effort: 6, impact: 7, before: "Quarterly", after: "Weekly", annualUSD: 460_000, wave: 2, owner: "Head of Account Management", control: "Account manager owns every save plan", rationale: "Churn signals are visible in volume and ticket data 6–8 weeks before notice. AI flags and briefs; humans run the conversation." },
  { id: "W07", name: "Month-end freight accrual", dept: "Finance", mode: "assist", effort: 5, impact: 4, before: "6 days", after: "2 days", annualUSD: 90_000, wave: 2, owner: "Controller", control: "Controller signs off accrual journal", rationale: "Estimation needs judgement, but 80% of the work is gathering unbilled loads across three systems." },
  { id: "W08", name: "RFP response drafting", dept: "Sales", mode: "assist", effort: 7, impact: 8, before: "11 days", after: "3 days", annualUSD: 720_000, wave: 2, owner: "VP Sales", control: "Solutions lead approves final submission", rationale: "Team declines a third of RFPs for lack of capacity. Past answers are reusable with review." },
  { id: "W09", name: "Driver timesheet reconciliation", dept: "Finance", mode: "automate", effort: 7, impact: 3, before: "2 days", after: "3 hrs", annualUSD: 60_000, wave: 3, owner: "Payroll Manager", control: "Variance over 5% held for review", rationale: "Valuable but dependent on telematics API access, which is a wave 3 prerequisite." },
  { id: "W10", name: "Network lane pricing review", dept: "Sales", mode: "assist", effort: 8, impact: 6, before: "Annual", after: "Monthly", annualUSD: 340_000, wave: 3, owner: "CFO", control: "Pricing committee approves rate changes", rationale: "High value, but requires a cleaned two-year cost history first." },
];

export const WAVES = [
  { wave: 1, window: "Days 0–30", focus: "Fast, low-risk automations that release revenue soonest" },
  { wave: 2, window: "Days 31–60", focus: "Assist workflows with named approvers and measured adoption" },
  { wave: 3, window: "Days 61–90", focus: "Items gated by data access or clean history" },
];

/* ---------- Departmental matrix ---------- */
export interface UseCase { name: string; detail: string; before: string; after: string }
export const DEPARTMENTS: { id: string; label: string; automate: UseCase[]; assist: UseCase[] }[] = [
  {
    id: "revenue", label: "Revenue and sales",
    automate: [
      { name: "Lead capture, enrichment and routing", detail: "Every inbound lead enriched, scored and assigned without a human touch.", before: "18 hrs", after: "4 min" },
      { name: "Meeting booking from qualified replies", detail: "Calendar slots offered in the first reply, confirmations logged to CRM.", before: "26 hrs", after: "Instant" },
      { name: "CRM hygiene and activity logging", detail: "Emails, calls and stage changes captured automatically.", before: "Weekly", after: "Real time" },
    ],
    assist: [
      { name: "Discovery prep briefs", detail: "Account history, likely objections and pricing context, ready before the call.", before: "45 min", after: "5 min" },
      { name: "Proposal and RFP drafting", detail: "First draft from approved content; rep edits and owns the send.", before: "11 days", after: "3 days" },
      { name: "Deal risk review", detail: "Stalled deals flagged with the evidence; manager decides the play.", before: "Monthly", after: "Weekly" },
    ],
  },
  {
    id: "ops", label: "Operations and fulfilment",
    automate: [
      { name: "Order entry from email and PDF", detail: "Purchase orders parsed and validated into the ERP.", before: "3.5 days", after: "40 min" },
      { name: "Inventory and status updates", detail: "System-to-system updates that today rely on re-keying.", before: "Daily batch", after: "Real time" },
      { name: "Supplier document checks", detail: "Certificates, insurance and compliance docs verified on arrival.", before: "9 days", after: "1 day" },
    ],
    assist: [
      { name: "Exception triage", detail: "Delays and shortages ranked by revenue at risk with a drafted fix.", before: "6.5 hrs", after: "35 min" },
      { name: "Capacity planning", detail: "Scenario drafts from order pipeline; planner sets the plan.", before: "Weekly", after: "Daily" },
      { name: "SOP authoring", detail: "Procedures drafted from recorded work; process owner approves.", before: "3 weeks", after: "4 days" },
    ],
  },
  {
    id: "cx", label: "Customer experience",
    automate: [
      { name: "Status and where-is-my-order enquiries", detail: "Answered from live system data, with escalation rules.", before: "3 hrs", after: "Instant" },
      { name: "Ticket classification and routing", detail: "Intent, product and urgency tagged on arrival.", before: "2 hrs", after: "Seconds" },
      { name: "Post-resolution surveys and tagging", detail: "Feedback captured and coded without manual review.", before: "Monthly", after: "Real time" },
    ],
    assist: [
      { name: "Complex reply drafting", detail: "Agent receives a drafted reply with cited policy; agent sends.", before: "38 min", after: "9 min" },
      { name: "Renewal risk signals", detail: "Usage and ticket patterns flagged weeks before notice.", before: "Quarterly", after: "Weekly" },
      { name: "Knowledge base upkeep", detail: "Gaps found from tickets, articles drafted for review.", before: "Ad hoc", after: "Weekly" },
    ],
  },
  {
    id: "finance", label: "Finance and admin",
    automate: [
      { name: "Invoice capture and three-way match", detail: "Supplier invoices matched to PO and receipt automatically.", before: "5 days", after: "4 hrs" },
      { name: "Delivery-to-invoice trigger", detail: "Customer invoices raised the moment proof of delivery lands.", before: "4.1 days", after: "2 hrs" },
      { name: "Expense policy checks", detail: "Every claim checked against policy before approval.", before: "1 week", after: "Same day" },
    ],
    assist: [
      { name: "Collections prioritisation", detail: "Overdue accounts ranked with a drafted, tone-appropriate message.", before: "DSO 54", after: "DSO 41" },
      { name: "Month-end accruals", detail: "Data gathered and estimates proposed; controller signs off.", before: "6 days", after: "2 days" },
      { name: "Board and variance commentary", detail: "First-draft commentary from the ledger; CFO edits.", before: "3 days", after: "1 day" },
    ],
  },
];
