---
stepsCompleted: ["step-01-validate-prerequisites", "step-02-design-epics"]
inputDocuments: [
  "_bmad-output/prds/article-manager-tdd/prd.md",
  "_bmad-output/planning-artifacts/architecture/article-manager-tdd/architect.md",
  "_bmad-output/planning-artifacts/ux-designs/ux-test_bamd_tdd-2026-07-06/DESIGN.md",
  "_bmad-output/planning-artifacts/ux-designs/ux-test_bamd_tdd-2026-07-06/EXPERIENCE.md"
]
---

# test_bamd_tdd - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for test_bamd_tdd, decomposing the requirements from the PRD, UX Design, and Architecture requirements into implementable stories.

## Requirements Inventory

### Functional Requirements
FR-1.1: Admin can create, read, update, and delete articles.
FR-1.2: Admin can switch articles between Draft and Published states.
FR-1.3: Only articles with Published status are visible to Visitors.
FR-1.4: Admin can set and update the available quantity for each article.
FR-2.1: Articles can be assigned to one or more categories and tags.
FR-2.2: Full-text search across titles and content.
FR-2.3: Ability to filter articles by category or tag.
FR-2.4: Articles are displayed in pages (15 per page).
FR-3.1: Authenticated users can purchase an article by clicking a "Purchase" button.
FR-3.2: System must verify quantity > 0 before allowing a purchase.
FR-3.3: Successful purchase immediately decrements article quantity by 1.
FR-3.4: Every purchase is recorded in the orders table.
FR-3.5: Frontend must display current stock quantity via polling.
FR-3.6: Out of Stock label displayed when quantity is 0, and purchase disabled.
FR-4.1: Users can create accounts (Username, Email regex, Password min 8 chars + 1 number).
FR-4.2: Secure login for Administrator to access management dashboard.
FR-4.3: Route Protection middleware for purchases and /admin.

### NonFunctional Requirements
NFR-1: Tech Stack: Next.js App Router, SQLite, Drizzle, Vitest, Playwright.
NFR-2: Strict TDD: Red-Green-Refactor cycle for all production code.
NFR-3: Linearity: Strict sequential implementation following user stories.
NFR-4: Green-Gate: Every story requires a passing E2E test to be "Done".
NFR-5: Prototype Scope: Local machine, no production-grade auth/concurrency.
NFR-6: TDD Coverage: 100% of FRs must be linked to at least one passing test.
NFR-7: Regression Rate: Zero regressions introduced during Refactor phase.
NFR-8: Demo Stability: 100% success rate of "Golden Path" in live demo.

### Additional Requirements
- Technical Decision: Monolithic Next.js App Router.
- Data Model: SQLite normalized, UUIDs stored as TEXT.
- Layered Architecture: UI -> Service -> Data Access.
- Implementation Strategy: Specialist TDD Agent execution.
- SQLite Isolation: :memory: for tests, local .db file for demo.
- Folder Structure: src/app, src/components, src/lib, src/services, src/tests.
- Auth: JWT in Header for session management.
- UI Sync: Client-Side Polling (SWR/setInterval) for stock updates.
- E2E Setup: Dedicated story for Playwright configuration and environment baseline.

### UX Design Requirements
UX-DR1: "Modern E-Commerce" visual identity (Amazon/Alibaba inspired).
UX-DR2: Color Palette: Primary Blue (#2563eb), Success Green (#22c55e), Danger Red (#ef4444).
UX-DR3: Typography: Inter, system-ui, sans-serif.
UX-DR4: Component ArticleCard: thumbnail, title, status label, hover elevation.
UX-DR5: Component StockLabel: pill-shaped, high-contrast green/red.
UX-DR6: Component FluidSearch: minimal input, integrated icon, smooth focus transition.
UX-DR7: Component ModernPagination: rounded buttons, active state highlighted.
UX-DR8: Behavior Dynamic Stock Polling: re-fetch every 5s, CSS opacity/color fade for status change.
UX-DR9: Behavior Fluid Search: skeleton screens, fast transition to results grid.
UX-DR10: Accessibility: 4.5:1 contrast ratio for status labels, full Tab/Enter keyboard nav, ARIA labels.
UX-DR11: Responsive Design: Optimized for both Desktop and Mobile.
UX-DR12: Admin Dashboard: Professional, efficient layout for content management.

### FR Coverage Map

FR-4.1, 4.2, 4.3: Epic 1 - Security & Access Foundation
FR-1.1, 1.2, 1.4, 2.1: Epic 2 - Admin Content Management
FR-1.3, 2.2, 2.3, 2.4: Epic 3 - Public Discovery & Catalog
FR-3.1, 3.2, 3.3, 3.4, 3.5, 3.6: Epic 4 - Commerce Flow & Real-time Stock

## Epic List

### Epic 1: Security & Access Foundation
Establish the identity system and testing baseline.
**FRs covered:** FR-4.1, FR-4.2, FR-4.3
**Goal:** Users can register/login and routes are protected. Includes E2E environment setup.

### Epic 2: Admin Content Management
Enable administrators to curate the academic article library and manage user accounts.
**FRs covered:** FR-1.1, FR-1.2, FR-1.4, FR-2.1, FR-4.4
**Goal:** Admin can manage articles, stock, categories, and user accounts with a dedicated professional dashboard.

### Epic 3: Public Discovery & Catalog
Provide a high-performance, accessible interface for visitors to find articles.
**FRs covered:** FR-1.3, FR-2.2, FR-2.3, FR-2.4
**Goal:** Visitors can search, filter, and browse the published catalog using modern e-commerce UI patterns.

### Epic 4: Commerce Flow & Real-time Stock
Implement the high-stakes purchase flow and dynamic stock updates.
**FRs covered:** FR-3.1, FR-3.2, FR-3.3, FR-3.4, FR-3.5, FR-3.6
**Goal:** Authenticated users can buy articles with real-time stock polling and robust handling of race conditions.
