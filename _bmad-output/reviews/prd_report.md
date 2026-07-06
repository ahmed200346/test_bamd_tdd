# Adversarial Review Report: prd.md
**Verdict:** A wishlist masquerading as a requirement document.

- **Ambiguous "Purchase Request"**: The PRD specifies requests using "only Name and Email," but fails to define validation rules or handling for duplicate requests.
- **Pagination Indeterminacy**: It specifies "15 per page" but doesn't clarify if this applies to the Public view, Admin dashboard, or both.
- **"Secure" as a Buzzword**: FR-4.1 demands "Secure login" without defining what "secure" means (Hashing algorithm? Session timeout? MFA?). In an academic context, "secure" without a spec is meaningless.
- **API Route Exposure**: Route protection (FR-4.2) targets `/admin` routes, but fails to mention `/api/admin` endpoints, leaving the backend potentially wide open.
- **Taxonomy Ambiguity**: FR-2.1 says "one or more categories and tags." It is unclear if categories are single-select and tags are multi-select, or if both are multi-select.
- **Incomplete Order State Machine**: FR-3.2 mentions `Pending` orders, but doesn't define the state transitions or requirements for the `Confirmed` and `Rejected` states.
- **Total Absence of Error Requirements**: There is no mention of how the system should handle DB failures or invalid inputs. "Provable quality" requires specified error behaviors.
- **Naive Success Metrics**: "Zero regressions" is an aspirational fantasy, not a metric. There is no definition of how a regression is detected or measured.
- **The "Golden Path" Fallacy**: The demo stability metric focuses on a linear happy path. It ignores the "Dark Paths" (e.g., deleting a published article with active orders) that a jury will actually test.
- **Pagination Priority Paradox**: Pagination is listed as P2, yet the justification is "to ensure performance." If performance is a constraint, it cannot be a low priority.
