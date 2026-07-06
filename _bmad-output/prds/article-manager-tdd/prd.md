---
title: Academic TDD Article Manager
status: draft
created: 2026-07-05
updated: 2026-07-06
---

# Product Requirements Document (PRD): Academic TDD Article Manager

## 1. Vision & Strategic Intent
The **Academic TDD Article Manager** is a technical prototype designed to demonstrate the efficacy of the **Test-Driven Development (TDD)** methodology within a modern web stack. 

Unlike a commercial product, its primary "customer" is an academic jury. The success of the project is measured not by the complexity of its features, but by the **rigor of its implementation process** and the **provable quality** of the resulting software.

### 1.1 Core Objectives
- **Demonstrate TDD**: Show a flawless execution of the Red-Green-Refactor cycle.
- **Enforce Sequentiality**: Implement features strictly following a dependency-mapped set of User Stories.
- **Guarantee Reliability**: Ensure every feature is validated by an End-to-End (E2E) test.

## 2. User Personas
### 2.1 The Administrator (Admin)
*The content curator and business operator.*
- **Goals**: Maintain a high-quality library of articles, track sales, and manage user accounts.
- **Key Actions**: Create/Edit/Delete articles, manage stock levels, toggle visibility (Draft $\rightarrow$ Published), view purchase history, manage user roles and accounts.

### 2.2 The Visitor
*The content consumer.*
- **Goals**: Find relevant articles and purchase them.
- **Key Actions**: Browse public articles, search by keyword/category, create an account, purchase an article.

## 3. Functional Requirements

### 3.1 Content Lifecycle Management
| ID | Requirement | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-1.1** | Article CRUD | Admin can create, read, update, and delete articles. | P0 |
| **FR-1.2** | Status Workflow | Admin can switch articles between `Draft` and `Published` states. | P0 |
| **FR-1.3** | Public Visibility | Only articles with `Published` status are visible to Visitors. | P0 |
| **FR-1.4** | Stock Management | Admin can set and update the available quantity for each article. | P0 |

### 3.2 Discovery & Organization
| ID | Requirement | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-2.1** | Taxonomy | Articles can be assigned to one or more categories and tags. | P1 |
| **FR-2.2** | Dynamic Search | Full-text search across titles and content. | P1 |
| **FR-2.3** | Advanced Filtering | Ability to filter articles by category or tag. | P1 |
| **FR-2.4** | Pagination | Articles are displayed in pages (15 per page) to ensure performance and UX. | P2 |

### 3.3 Commerce Flow
| ID | Requirement | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-3.1** | Direct Purchase | Authenticated users can purchase an article by clicking a "Purchase" button. | P0 |
| **FR-3.2** | Stock Verification | The system must verify `quantity > 0` before allowing a purchase. | P0 |
| **FR-3.3** | Inventory Update | A successful purchase immediately decrements the article's quantity by 1 in the database. | P0 |
| **FR-3.4** | Order Recording | Every purchase is recorded in the `orders` table with: Article ID, User Email, and Username. | P0 |
| **FR-3.5** | Dynamic Stock UI | The frontend must display the current stock quantity. The page must automatically update this value via polling (without manual refresh). | P0 |
| **FR-3.6** | Out of Stock Label | When quantity is 0, the article must display an "Out of Stock" label and the purchase action must be disabled. | P0 |

### 3.4 Access Control
| ID | Requirement | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-4.1** | User Account Creation | Users can create an account with: **Username**, **Email** (valid format regex), and **Password** (min 8 characters, at least 1 number). | P0 |
| **FR-4.2** | Admin Auth | Secure login for the Administrator to access the management dashboard. | P0 |
| **FR-4.3** | Route Protection | Middleware prevents unauthenticated users from purchasing and prevents Visitors from accessing `/admin` routes. | P0 |
| **FR-4.4** | User Management | Administrator can view all registered users, modify their roles, and delete accounts. | P1 |

## 4. Non-Functional Requirements

### 4.1 Technical Stack
- **Frontend**: Next.js (App Router).
- **Backend**: Next.js Server Actions/API Routes.
- **Database**: SQLite.
- **Testing**: 
    - Integration/Unit tests using SQLite in-memory (`:memory:`).
    - E2E tests for User Story validation.

### 4.2 Methodology Constraints (The "Academic Core")
- **Strict TDD**: No production code is written without a failing test first.
- **Linearity**: Implementation must strictly follow the order defined in `user_stories.md`.
- **Green-Gate**: A User Story is only considered "Done" when its corresponding E2E test is green.
- **Prototype Scope**: This is a local-machine prototype. Complex concurrency (race conditions) and production-grade auth (MFA, email verification) are out of scope.

## 5. Success Metrics & Validation
- **TDD Coverage**: 100% of Functional Requirements must be linked to at least one passing test.
- **Regression Rate**: Zero regressions introduced during the "Refactor" phase of the TDD cycle.
- **Demo Stability**: 100% success rate of the "Golden Path" (Create $\rightarrow$ Publish $\rightarrow$ Buy $\rightarrow$ Stock Update) during live presentation.

## 6. Out of Scope
- Integration with real payment gateways.
- Full User Account system (registration with email verification, password recovery).
- Multi-admin roles or complex permissions.
- Deployment to cloud infrastructure (local demo only).
