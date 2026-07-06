# Adversarial Review Report: capabilities.md
**Verdict:** A padded list designed to inflate the project's perceived scope.

- **CRUD Fragmentation**: Splits "Creation," "Modification," and "Deletion" into three capabilities (CAP-1, 2, 3) to artificially inflate the count. This is a single "Article Management" capability.
- **Hardcoded Constants**: CAP-8 specifies "pages of 15." A capability should describe the *ability* to paginate, not a specific configuration value.
- **Behavior vs. Capability**: CAP-13 describes a "redirect to login," which is a UI behavior. The capability is "Access Control."
- **Redundant Inverse Capabilities**: CAP-13 (Admin access) and CAP-14 (Visitor access) are the same system. Listing them separately is fluff.
- **Generic Search**: CAP-6 mentions "keywords" but ignores the PRD's specific requirement for "full-text search across titles and content."
- **One-Sided Order Logic**: CAP-11 handles the Admin's "Confirm/Reject" action but completely ignores the visitor's experience of that state change.
- **"Manage" Weasel Word**: CAP-5 uses "manage categories." This is too vague. Does it include creating, renaming, or deleting categories?
- **Incomplete Order Visibility**: CAP-10 only mentions "Pending" orders. A real system needs a capability to view the full order history (Confirmed/Rejected).
- **Input Validation Void**: There are no capabilities addressing input validation. The system is currently "capable" of accepting any garbage the user provides.
- **Technical vs. Functional Signals**: Success signals like "persists in SQLite" are technical implementation details, not functional success signals (which should be "Admin sees the article in the list").
