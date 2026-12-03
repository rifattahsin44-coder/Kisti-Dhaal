## Prototype architecture
- Keep all displayed scenario and financial values as literals in `src/data/mock.ts`; components only select stored states so the prototype never computes product outcomes.
- Use TanStack file routes for the six pages and a shared root shell; this preserves native navigation, page metadata and browser history.
- Share cohort selection in React context only; the prototype starts fresh on reload and never requires a persistent service.
- Bundle fonts locally and keep product interactions free of external requests; the mockup must work without external services.
- Store the mapping for all five-switch combinations and display an explicitly hypothetical stored comparison; this prevents repayment controls from becoming an optimization engine.
