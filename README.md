# StreamFlow website

Next.js (App Router) + TypeScript + Tailwind v4 + GSAP ScrollTrigger + Lucide.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to ./out (deploy to Vercel, Netlify, S3, etc.)
```

Read `CLAUDE.md` first: it locks brand, tone, competitive rules and the design system.

## Where things live
- `lib/model.ts` — ROI model (pure functions), USD→INR rate, formatters. Every coefficient is shown to visitors.
- `lib/content.ts` — all copy and data. Values marked `PLACEHOLDER` must be replaced with real engagement data before launch.
- `components/` — Nav, Hero, Calculator, Pipeline (GSAP pinned scroll), AuditPreview, DeptMatrix, Intake, Footer.

## Before launch
1. Replace `PLACEHOLDER` benchmarks in `lib/content.ts`.
2. Update `USD_TO_INR` in `lib/model.ts` (set to 95).
3. Wire the intake form submit (`TODO` in `components/Intake.tsx`) to your CRM/scheduler; the confirmation copy promises an emailed copy and a one-business-day reply.
4. Replace the contact email in `components/Footer.tsx`.
