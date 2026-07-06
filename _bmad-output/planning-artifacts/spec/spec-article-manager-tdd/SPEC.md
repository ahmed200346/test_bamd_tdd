---
companions:
  - capabilities.md
sources:
  - ../prds/article-manager-tdd/prd.md
  - ../architecture-article-manager-tdd/architect.md
---

# SPEC: Academic TDD Article Manager

## 1. Purpose
This document specifies the functional logic and technical contracts for the Academic TDD Article Manager. It serves as the source of truth for the TDD Agent to implement features sequentially.

## 2. Functional Specifications

### 2.1 Authentication & Session
- **Registration**: Users provide `username`, `email`, and `password`. 
    - Email must match a standard regex format.
    - Password must be $\ge 8$ characters and contain at least one digit.
- **Session Management**: 
    - Upon successful login, the server issues a **JWT (JSON Web Token)**.
    - The client must include this JWT in the `Authorization: Bearer <token>` header for all protected requests.
- **Route Guarding**: Next.js Middleware must intercept requests to `/admin/*` and `/api/purchase`. If the JWT is missing or invalid, the system returns a `401 Unauthorized` or redirects to `/login`.

### 2.2 Commerce & Stock Logic
- **Purchase Request**: `POST /api/purchase`
    - **Input**: `articleId` (UUID).
    - **Pre-condition**: User must be authenticated.
    - **Logic**:
        1. Fetch article by `articleId`.
        2. If article not found $\rightarrow$ Return `404 Not Found`.
        3. If `article.quantity <= 0` $\rightarrow$ Return `400 Bad Request` ("Out of Stock").
        4. Decrement `article.quantity` by 1.
        5. Create record in `orders` table: `{ article_id, user_id, user_email, user_username, created_at }`.
        6. Commit transaction.
    - **Success**: Return `200 OK` with updated stock count.

### 2.3 Dynamic UI Polling
- **Mechanism**: The article list and detail pages must use a client-side polling strategy (e.g., SWR `refreshInterval` or `setInterval`).
- **Frequency**: Polling occurs every 5 seconds.
- **State Transition**:
    - If `quantity > 0`: Display numeric count and "Purchase" button.
    - If `quantity == 0`: Display "Out of Stock" label and disable the "Purchase" button.

### 2.4 Taxonomy (Many-to-Many)
- **Mapping**: An article can belong to $0 \dots N$ categories and $0 \dots N$ tags.
- **Storage**: Relationships are managed via the `article_categories` and `article_tags` join tables.

### 2.5 User Management
- **User Listing**: `GET /api/admin/users`
    - **Logic**: Returns a list of all registered users with their `username`, `email`, and `role`.
- **Role Update**: `PATCH /api/admin/users/:id`
    - **Input**: `{ role: 'admin' | 'user' }`.
    - **Logic**: Updates the user's role in the `users` table.
- **User Deletion**: `DELETE /api/admin/users/:id`
    - **Logic**: Removes the user from the `users` table. Orders associated with the user are preserved (orphaned) or handled via soft-delete.
- **Authorization**: These endpoints must be protected by the `/admin` route guard.

## 3. Technical Constraints & Error Handling
- **Persistence**: SQLite is the primary store. For automated tests, `:memory:` is used.
- **Test Isolation**: To prevent race conditions in Vitest, tests must be executed **sequentially** (`--threads false` or similar).
- **Error Responses**:
    - `400 Bad Request`: Validation failure or business logic violation (e.g., Out of Stock).
    - `401 Unauthorized`: Missing or invalid JWT.
    - `403 Forbidden`: Authenticated user attempting to access Admin routes.
    - `404 Not Found`: Resource does not exist.
    - `500 Internal Server Error`: Unexpected database or server failure.

## 4. TDD Execution Model
The specialist TDD agent must follow the **Sequential Feature Loop**:
1. **RED**: Write a failing test (Unit for logic, E2E for Golden Path).
2. **GREEN**: Implement the minimal code to pass.
3. **REFACTOR**: Clean code and optimize queries.
4. **VERIFY**: Ensure no regressions in previous capabilities.
5. **NEXT**: Advance to the next User Story.
