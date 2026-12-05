# KistiDhal · কিস্তিঢাল
**Live Demo:** https://kisti-dhaal.netlify.app/
A Bangla-first agricultural-finance prototype that helps microfinance institutions visualize area-level climate exposure and explore harvest-aligned repayment support.

## Problem and audience

Smallholder farmers often pay weekly installments, while income arrives at harvest. Floods, excess rain and heat can disrupt income before a lender notices collection stress. KistiDhal demonstrates earlier climate-risk awareness for MFI headquarters, branch managers and field officers. Target customers are MFIs, NGOs and cooperatives in Bangladesh.

**Category 2.4 — Financial Inclusion / Microfinance. Primary SDG target 1.5; supporting 8.10 and 13.1.**

## Round 1 scope

This is an Aethermind 2026 Round 1 **static, frontend-only interactive mockup**. Every borrower cohort is synthetic; every replay score, indicator, performance metric and repayment comparison is illustrative, not measured. The 2022 event provides scenario context, not verified historical detection results.

No backend, database, authentication, APIs, fetch requests, weather integrations, LLM, AI/ML, forecasting, risk calculation, repayment optimization, file upload or CSV parsing is implemented. No individual borrower default prediction or proven default reduction is claimed. Actual repayment changes require MFI authorization.

The framework supplies the page-rendering shell; it does not supply product server logic. All interactions are React state. Fonts are bundled and no third-party network requests are required by the product.

## Workflow and six pages

1. **Home `/`**: purpose, causal chain and earlier-warning illustration.
2. **Replay `/replay`**: nine snapping timeline states; five affected and two control areas; selected-area Recharts timeline; stored component breakdown; visible false alarm.
3. **Portfolio `/portfolio`**: six predefined priority-ranked synthetic cohorts; select a cohort and continue.
4. **Plan `/plan`**: selected cohort, five switches and a stored illustrative before/after scenario. All 32 combinations map to predefined comparisons; no financial math runs.
5. **Alert `/alert`**: three stored Bangla messages, SMS/WhatsApp previews and explicit-click clipboard copying. No messages are sent.
6. **About `/about`**: working scoring, planned sources and responsible-use tabs. The formula is text only.

Selection is shared in React context across client-side navigation. Reloading starts a fresh prototype session. Direct links use safe defaults. Browser back/forward is supported. CSV upload and other historical events are disabled with build-phase explanations.

## Technology and development

React 19, TypeScript, TanStack Start/Router, Vite, Tailwind CSS v4, shadcn/Radix, Lucide and Recharts. English Inter and Noto Sans Bengali are locally bundled through Fontsource.

```sh
bun install
bun run dev
bun run test
```

The platform automatically builds and checks the app. For a standalone deployment, `bun run build` produces the framework output.

## Structure

```text
src/data/mock.ts                 All predefined product values
src/components/kistidhal/        Bilingual controls, shared state and shell
src/components/ui/               shadcn/Radix controls
src/features/                    Six page implementations
src/routes/                      TanStack file routes and page-specific metadata
src/styles.css                   Exact semantic design tokens and local fonts
src/test/                        Route and mock-data invariant tests
```

## Mock data

`src/data/mock.ts` is the only source of displayed risk scores, tiers, components, charts, events, performance numbers, portfolio figures, options, comparisons, farmer alerts and planned source details. Author-time literal scenarios are never generated or calculated by the browser. Risk chips always include a tier icon and label. Kurigram deliberately produces one brief control-area threshold crossing.

Financial cohort dates are fictional December 2026 examples, separate from the contextual historical replay. Repayment comparisons are fixed teaching scenarios, not cohort-specific computations. Data-source license statuses all require confirmation before commercial use. Flood-event dates and affected classifications require independent official validation.

## AI tools used

- **OpenAI Codex** for frontend refinement and verification.

### Other tools

Add any other competition-disclosure tools here when used in later phases.
