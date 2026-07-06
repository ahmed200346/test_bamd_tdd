# Technical Plan: Academic TDD Article Manager

## 1. Architectural Overview
The system is designed as a monolithic web application using **Next.js (App Router)**. To meet the academic requirement of demonstrating TDD, the architecture prioritizes **testability**, **isolation**, and a **disciplined implementation sequence**.

### 1.1 Technology Stack
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Database**: SQLite (Stored as local file for demo, `:memory:` for tests)
- **ORM**: Drizzle ORM
- **Authentication**: JWT (JSON Web Tokens) passed via request headers.
- **Testing**: 
    - **Unit/Integration**: Vitest (Sequential execution to avoid shared-memory race conditions).
    - **End-to-End (E2E)**: Playwright (Validating the "Golden Path" User Stories).

---

## 2. Data Model (SQLite)
The database is normalized to support a many-to-many taxonomy and a simplified purchase flow. All IDs are stored as `TEXT` (UUID format).

### 2.1 Tables
- **`users`**: `id (TEXT)`, `username (TEXT, UNIQUE)`, `email (TEXT, UNIQUE)`, `password_hash (TEXT)`, `role (TEXT: 'admin'|'user')`, `created_at`.
- **`articles`**: `id (TEXT)`, `title (TEXT)`, `content (TEXT)`, `status (TEXT: 'draft'|'published')`, `quantity (INTEGER)`, `created_at`, `updated_at`.
- **`categories`**: `id (TEXT)`, `name (TEXT, UNIQUE)`.
- **`article_categories`**: `article_id (FK)`, `category_id (FK)`.
- **`tags`**: `id (TEXT)`, `name (TEXT, UNIQUE)`.
- **`article_tags`**: `article_id (FK)`, `tag_id (FK)`.
- **`orders`**: `id (TEXT)`, `article_id (FK)`, `user_id (FK)`, `user_email (TEXT)`, `user_username (TEXT)`, `created_at`.

---

## 3. Technical Implementation Strategy

### 3.1 Layered Architecture
The application is split into three distinct layers to ensure a clean TDD cycle:
1. **UI Layer (React Server/Client Components)**: Handles presentation. Stock updates are handled via **Client-Side Polling** (SWR/setInterval) to provide a dynamic experience without manual refreshes.
2. **Service Layer (Business Logic)**: Plain TypeScript functions (e.g., `purchaseArticle`, `validateAuth`). This is the primary target for Unit Tests.
3. **Data Access Layer (Repositories)**: Direct SQLite queries via Drizzle.

### 3.2 TDD Execution Flow (Sequential Cycle)
Implementation is strictly handled by a **Specialist TDD Agent** following this individual feature loop:
1. **RED**: Write a failing test (Unit or E2E) describing the specific behavior.
2. **GREEN**: Implement the minimal amount of code to make the test pass.
3. **REFACTOR**: Improve structure and optimize while keeping the test green.
4. **NEXT**: Move to the next feature only after the current one is fully verified.

### 3.3 SQLite Isolation Strategy
- **Testing Environment**: Use `file::memory:?cache=shared`. Tests must run **sequentially** to prevent data corruption across parallel suites.
- **Demo Environment**: Local `.db` file for persistence during the jury presentation.

---

## 4. Folder Structure
```text
src/
├── app/                # Next.js App Router
│   ├── (auth)/         # Login/Account creation
│   ├── (admin)/        # Dashboard & Content Management
│   └── (public)/       # Article View, Search, & Purchase
├── components/         # Shared UI
│   ├── ui/             # Atomic components (including "Out of Stock" label)
│   └── features/       # Feature-specific logic (e.g., Stock Polling)
├── lib/                # Shared utilities
│   └── db/             # SQLite connection & Drizzle schema
├── services/           # Business Logic (TDD Heart)
│   ├── article.service.ts
│   ├── order.service.ts
│   ├── auth.service.ts
│   └── user.service.ts
└── tests/
    ├── e2e/            # Playwright "Golden Path" tests
    └── unit/           # Vitest Service tests
```

---

## 5. Key Technical Trade-offs

| Decision | Trade-off | Justification |
| :--- | :--- | :--- |
| **JWT in Header** | Complexity $\rightarrow$ Statelessness | Ideal for prototype; avoids complex session management in SQLite. |
| **Client Polling** | Server Load $\rightarrow$ UI Dynamicism | Simple implementation for local demo to show real-time stock changes. |
| **Sequential TDD** | Speed $\rightarrow$ Rigor | Ensures a flawless demonstration of the Red-Green-Refactor cycle. |
| **Plaintext/Default Hash**| Security $\rightarrow$ Simplicity | Acceptable for a local-machine prototype for a jury. |

---

## 6. Implementation Roadmap (Sequential)
1. **Infrastructure & Auth Foundation**: SQLite Schema + `users` table $\rightarrow$ JWT Auth $\rightarrow$ Route Guarding.
2. **Admin Article CRUD**: Create $\rightarrow$ Edit $\rightarrow$ Delete.
3. **Taxonomy Management**: Category CRUD $\rightarrow$ Article-Category Mapping.
4. **Visibility Logic**: `Draft` vs `Published` routing.
5. **Public Access**: Article View $\rightarrow$ Dynamic Stock Display $\rightarrow$ Search.
6. **Commerce Flow**: User Login $\rightarrow$ Stock Check $\rightarrow$ Purchase $\rightarrow$ `orders` recording.
7. **User Management**: Admin User List $\rightarrow$ Role Update $\rightarrow$ User Deletion.
8. **Final Polish**: "Out of Stock" labels and E2E Golden Path validation.
