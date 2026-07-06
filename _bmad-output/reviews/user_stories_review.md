# Adversarial Review: user_stories.md

- **Direct Contradiction on Concurrency**: Story 4.1 AC 3 mandates "Race Condition Handling" for concurrent purchases, yet the Party Mode discussion (Section 4) explicitly states that "no complex race condition handling [is] required for the demo."
- **The "Dead-End" Purchase**: There is no user story for actually reading or accessing a purchased article. The flow ends at "creates a record in the orders table," leaving the user with a receipt but no content.
- **Missing User Order History**: Despite implementing a purchase flow, there is no story for a "My Purchases" or "Order History" view, rendering the `orders` table a write-only void.
- **Security Deception**: Story 1.2 promises a "secure password," but the Party Mode architectural decisions (Section 6) mandate "plaintext" storage for the prototype.
- **Ghost Requirements**: Story 1.3 AC 4 introduces "Login Throttling" (429 Too Many Requests), a requirement that appears nowhere in the `epics.md` or the Party Mode discussion.
- **Technical Ambiguity in Search**: Story 3.2 claims "Full-text Search," but fails to specify if this is a simple SQLite `LIKE` query or an actual FTS5 implementation, which are vastly different in terms of complexity and performance.
- **Simplistic Pagination Spec**: Story 3.4 AC 1 is a static example ("exactly 15 articles") rather than a functional specification for a paginated API (missing total count, total pages, and boundary handling).
- **Taxonomy Management Gap**: Story 2.4 only covers the creation and mapping of categories/tags; there are no stories for renaming or deleting these taxonomy terms.
- **Unbounded Inventory**: Story 2.3 allows updating stock but fails to define an upper bound or validation for extreme values, potentially allowing "billion-copy" articles.
- **Vague Input Validation**: Story 2.1 refers to "valid title and content" as a prerequisite, but provides no actual acceptance criteria for what constitutes "valid" (e.g., minimum length, character restrictions).
- **Administrative Blindspot**: While the Admin can manage content, there are no stories for managing the user base, modifying user roles, or auditing account activity.
- **UX Subjectivity**: Story 4.2 AC 3 mandates a "smooth CSS opacity/color fade," which is a stylistic preference masquerading as a testable acceptance criterion.
