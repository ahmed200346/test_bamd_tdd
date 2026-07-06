---
topic: Epic Design & Evolution
updated: 2026-07-06T16:30
---

- (decision) Epic Structure: Refined 4-Epic linear progression to address adversarial review.
- (correction) Incompleteness: Replaced placeholders in `epics.md` with full requirements coverage map and epic list.
- (correction) UX-DR Orphanage: Added UX-DR12 (Admin Dashboard) and mandated that all UX-DRs be mapped to specific stories.
- (correction) Infrastructure Gap: Added explicit requirement for E2E (Playwright) environment setup in Epic 1.
- (correction) Commerce Risks: Mandated "Unhappy Path" and "Race Condition" stories in Epic 4 (e.g., simultaneous purchases).
- (correction) Transition Gaps: Required state-handling stories for session expiry transitions between Public (Epic 3) and Commerce (Epic 4) flows.
- (decision) Project Scope: Maintained "Prototype" status—no production-grade auth, but ensured "academic rigor" via comprehensive TDD coverage of edge cases.
- (decision) Location: Artifacts reside in `implementation-artifacts/` as the final source of truth for development.
