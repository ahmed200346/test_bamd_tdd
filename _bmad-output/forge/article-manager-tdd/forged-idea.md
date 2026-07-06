# Forged Idea: Academic TDD Article Manager

## Core Decision
A "Mini-Shop" prototype designed specifically to demonstrate TDD (Red-Green-Refactor) rigor to an academic jury.

## Technical Stack
- **Framework**: Next.js (App Router)
- **Persistence**: SQLite (Local/In-memory for tests)
- **Methodology**: Strict TDD driven by a sequential `user_stories.md` dependency chain.

## Scope & Features
- **Article Management**: CRUD with status workflow (Draft $\rightarrow$ Published).
- **Organization**: Categories and tags with dynamic search/filtering.
- **UX/UI**: Pagination (15 items/page), basic Admin Dashboard, and Public View.
- **Access Control**: 
    - **Admin**: Full management and purchase confirmation.
    - **Visitor**: Read-only access and purchase requests.
- **Purchase Flow (Simplified)**: Visitor (Name/Email) $\rightarrow$ Order Request $\rightarrow$ Admin Confirmation (No real payment).

## Validation Strategy
- **Test Level**: One End-to-End (E2E) test per User Story to validate the 'Green' state.
- **Constraint**: No story can be started until its antecedent is validated.
