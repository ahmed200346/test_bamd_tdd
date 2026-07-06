---
stepsCompleted: ["step-01-validate-prerequisites", "step-02-design-epics", "step-03-create-stories"]
inputDocuments: [
  "_bmad-output/prds/article-manager-tdd/prd.md",
  "_bmad-output/planning-artifacts/architecture/article-manager-tdd/architect.md",
  "_bmad-output/planning-artifacts/ux-designs/ux-test_bamd_tdd-2026-07-06/DESIGN.md",
  "_bmad-output/planning-artifacts/ux-designs/ux-test_bamd_tdd-2026-07-06/EXPERIENCE.md",
  "_bmad-output/implementation-artifacts/epics.md"
]
---

# User Stories: Academic TDD Article Manager

## Epic 1: Security & Access Foundation
Goal: Establish the identity system and testing baseline.
FRs covered: FR-4.1, FR-4.2, FR-4.3

### Story 1.1: E2E Testing Infrastructure & Baseline [X] DONE
As a Developer,
I want a configured Playwright E2E environment and a baseline smoke test,
So that I can prove the system is running and verify all subsequent features through a consistent test suite.

**Acceptance Criteria:**
**AC 1: Playwright Environment Setup**
- **Given** the project dependencies are installed.
- **When** I run the E2E test command (e.g., `npm run test:e2e`).
- **Then** the Playwright test runner initializes without errors.
**AC 2: Baseline Smoke Test (Home Page)**
- **Given** the application is running in the local development environment.
- **When** the E2E test navigates to the root URL (`/`).
- **Then** the page loads successfully.
- **And** the document title or a key element (e.g., "Academic TDD Article Manager") is visible on the page.
**AC 3: Test Reporting**
- **Given** the smoke test has executed.
- **When** the test finishes.
- **Then** a clear pass/fail result is reported in the terminal.

### Story 1.2: User Account Creation (The `users` table)
As a Visitor,
I want to create a personal account using my email and a secure password,
So that I can authenticate myself and eventually purchase articles.

**Acceptance Criteria:**
**AC 1: User Registration API**
- **Given** a user provides a valid username, a unique email address (regex validated), and a password (min 8 chars, at least 1 number).
- **When** the registration request is sent.
- **Then** the system creates a new record in the `users` table with the password stored as a secure one-way hash.
- **And** the user is returned a success confirmation.
**AC 2: Email Format Validation**
- **Given** a registration request with an invalid email format.
- **When** the request is processed.
- **Then** the system returns a `400 Bad Request` error specifying that the email format is invalid.
**AC 3: Password Complexity Enforcement**
- **Given** a registration request with a password that is either too short (< 8 chars) or lacks a number.
- **When** the request is processed.
- **Then** the system returns a `400 Bad Request` error specifying password requirements.
**AC 4: Email Uniqueness Constraint**
- **Given** an email address that already exists in the `users` table.
- **When** a new registration request is made with that same email.
- **Then** the system returns a `400 Bad Request` or `409 Conflict` error stating the email is already in use.

### Story 1.3: Administrator Secure Login (The JWT system)
As an Administrator,
I want to log in with my credentials and receive a secure session token,
So that I can access the management dashboard and perform administrative actions.

**Acceptance Criteria:**
**AC 1: Admin Authentication API**
- **Given** a registered user in the `users` table with Administrator privileges.
- **When** the user provides their correct email and password via the login request.
- **Then** the system verifies the credentials and returns a JWT in the response.
**AC 2: Invalid Credential Handling**
- **Given** a login request with an email that doesn't exist or an incorrect password.
- **When** the request is processed.
- **Then** the system returns a `401 Unauthorized` error.
**AC 3: Token Validity & Structure**
- **Given** a successfully issued JWT.
- **When** the token is decoded.
- **Then** it must contain the user's unique ID and an expiration timestamp.
**AC 4: Login Process**
- **Given** a registered user.
- **When** the user provides their correct email and password.
- **Then** the system verifies the provided password against the stored hash and returns a JWT in the response.

### Story 1.4: Route Protection Middleware
As a System Administrator,
I want middleware that protects sensitive routes and actions,
So that Visitors cannot access the Admin dashboard and unauthenticated users cannot initiate a purchase.

**Acceptance Criteria:**
**AC 1: Admin Route Guard (`/admin`)**
- **Given** a user is not authenticated (no valid JWT).
- **When** the user attempts to access any route under `/admin`.
- **Then** the system redirects the user to the Login page.
**AC 2: Purchase Action Protection**
- **Given** an unauthenticated user on a public article page.
- **When** the user clicks the "Purchase" button.
- **Then** the system redirects the user to the Login page.
**AC 3: Authenticated Access**
- **Given** a user has a valid JWT.
- **When** they access a protected route.
- **Then** the system allows the request to proceed.
**AC 4: Session Expiry Transition**
- **Given** a user's JWT has expired.
- **When** they attempt a protected action.
- **Then** the system redirects them to Login and saves the current URL as a `redirect_to` parameter.

## Epic 2: Admin Content Management
Goal: Enable administrators to curate the academic article library.
FRs covered: FR-1.1, FR-1.2, FR-1.4, FR-2.1

### Story 2.1: Article Schema & Basic CRUD
As an Administrator,
I want to create, read, update, and delete articles,
So that I can maintain the academic library of content.

**Acceptance Criteria:**
**AC 1: Article Table Creation**
- **Given** the application is initializing.
- **When** the schema is applied.
- **Then** a table `articles` is created with `id (UUID)`, `title`, `content`, `status`, `quantity`, `created_at`, `updated_at`.
**AC 2: Article Creation**
- **Given** a valid title and content.
- **When** a create request is sent.
- **Then** a record is inserted and a `201 Created` status is returned.
**AC 3: Article Retrieval**
- **Given** a valid article UUID.
- **When** a fetch request is made.
- **Then** the article details are returned; `404 Not Found` if UUID is missing.
**AC 4: Article Update**
- **Given** an existing article UUID and new content.
- **When** an update request is sent.
- **Then** the record is updated and `updated_at` is refreshed.
**AC 5: Article Removal**
- **Given** an existing article UUID.
- **When** a delete request is sent.
- **Then** the record is removed and `204 No Content` is returned.

### Story 2.2: Visibility & Status Workflow
As an Administrator,
I want to toggle the status of an article between Draft and Published,
So that I can review and refine content before it becomes visible to the public.

**Acceptance Criteria:**
**AC 1: Status Transition API**
- **Given** an existing article.
- **When** the status is changed to `Draft` or `Published`.
- **Then** the `status` column is updated and success is confirmed.
**AC 2: Valid State Enforcement**
- **Given** a status update request with an invalid value.
- **When** processed.
- **Then** a `400 Bad Request` is returned.
**AC 3: Default Status**
- **Given** a new article creation request.
- **When** no status is provided.
- **Then** the system defaults the status to `Draft`.
**AC 4: Visibility Filter**
- **Given** a "Draft" article.
- **When** requested via a public-facing API.
- **Then** a `404 Not Found` is returned.

### Story 2.3: Inventory & Stock Management
As an Administrator,
I want to set and update the available quantity for each article,
So that I can control how many copies of an academic piece are available for purchase.

**Acceptance Criteria:**
**AC 1: Stock Update API**
- **Given** a valid article UUID and a non-negative integer for quantity.
- **When** a stock update request is sent.
- **Then** the `quantity` column is updated in the `articles` table.
**AC 2: Invalid Quantity Handling**
- **Given** a negative integer for quantity.
- **When** the request is processed.
- **Then** a `400 Bad Request` is returned.

### Story 2.4: Taxonomy (Categories & Tags)
As an Administrator,
I want to assign articles to categories and tags,
So that the library is organized and discoverable.

**Acceptance Criteria:**
**AC 1: Taxonomy Table Creation**
- **Given** the application is initializing.
- **When** the schema is applied.
- **Then** tables `categories`, `tags`, `article_categories`, and `article_tags` are created.
**AC 2: Category/Tag Management**
- **Given** a name for a new category or tag.
- **When** a create request is sent.
- **Then** the record is inserted into the respective table.
**AC 3: Article-Taxonomy Mapping**
- **Given** an article UUID and a category/tag UUID.
- **When** a mapping request is sent.
- **Then** a record is created in the join table (`article_categories` or `article_tags`).
**AC 4: Mapping Removal**
- **Given** an existing mapping.
- **When** a removal request is sent.
- **Then** the join record is deleted.

### Story 2.5: Admin Dashboard UI (The "Professional" Interface)
As an Administrator,
I want a professional, efficient dashboard to manage my content and users,
So that I can perform all CRUD and Taxonomy actions without using API tools.

**Acceptance Criteria:**
**AC 1: Dashboard Layout (UX-DR12)**
- **Given** the user is on `/admin`.
- **When** the page loads.
- **Then** a professional layout is displayed featuring an article list, a user management list, and a management menu.
**AC 2: Article Management Interface**
- **Given** the Admin Dashboard is open.
- **When** the user interacts with the article list.
- **Then** they can trigger Create, Edit, and Delete actions via the UI.
**AC 3: Status & Stock Controls**
- **Given** an article edit form.
- **When** the user toggles the status or updates quantity.
- **Then** the change is persisted via the API and reflected in the UI.
**AC 4: Taxonomy Assignment UI**
- **Given** the article edit form.
- **When** the user selects categories or tags.
- **Then** the mappings are updated in the database.
**AC 5: User Management Interface**
- **Given** the Admin Dashboard is open.
- **When** the user interacts with the user list.
- **Then** they can update roles or delete user accounts via the UI.

### Story 2.6: User Management API
As an Administrator,
I want to view, modify, and delete user accounts,
So that I can control who has access to the system and manage administrative roles.

**Acceptance Criteria:**
**AC 1: User Listing API**
- **Given** the administrator is authenticated.
- **When** the request for the user list is sent.
- **Then** a list of all users (ID, username, email, role) is returned.
**AC 2: Role Update API**
- **Given** a valid user UUID and a new role (`admin` or `user`).
- **When** the update request is sent.
- **Then** the `role` column in the `users` table is updated.
**AC 3: User Removal API**
- **Given** a valid user UUID.
- **When** the delete request is sent.
- **Then** the user record is removed from the `users` table.

## Epic 3: Public Discovery & Catalog
Goal: Provide a high-performance, accessible interface for visitors to find articles.
FRs covered: FR-1.3, FR-2.2, FR-2.3, FR-2.4

### Story 3.1: Published Article Catalog
As a Visitor,
I want to see a list of all published articles,
So that I can browse the available academic content.

**Acceptance Criteria:**
**AC 1: Public Listing API**
- **Given** articles exist in the database.
- **When** the public catalog is requested.
- **Then** only articles with `status = 'published'` are returned.
**AC 2: Catalog UI (ArticleCard)**
- **Given** the catalog page.
- **When** articles are rendered.
- **Then** they use the `ArticleCard` component (UX-DR4) featuring a thumbnail, title, and status label.
**AC 3: Responsive Layout (UX-DR11)**
- **Given** a mobile or desktop browser.
- **When** the catalog is viewed.
- **Then** the grid adapts appropriately to the screen size.

### Story 3.2: Fluid Search (UX-DR6, UX-DR9)
As a Visitor,
I want to search for articles by keyword,
So that I can quickly find relevant content.

**Acceptance Criteria:**
**AC 1: Full-text Search API**
- **Given** a search query string.
- **When** the search request is sent.
- **Then** the system returns articles where the title or content matches the query.
**AC 2: Search UI Interaction**
- **Given** the search input.
- **When** the user focuses on the input or types.
- **Then** a smooth transition occurs (UX-DR6), and results are displayed with skeleton screens (UX-DR9) to maintain perceived performance.

### Story 3.3: Taxonomy Filtering
As a Visitor,
I want to filter the article list by category or tag,
So that I can narrow down the content to a specific topic.

**Acceptance Criteria:**
**AC 1: Filter API**
- **Given** a category or tag UUID.
- **When** a filtered request is sent.
- **Then** the system returns only articles associated with that specific taxonomy term.
**AC 2: Filter UI**
- **Given** the catalog page.
- **When** a user selects a category/tag.
- **Then** the list updates immediately to show filtered results.

### Story 3.4: Modern Pagination (UX-DR7)
As a Visitor,
I want the article catalog to be paginated,
So that the page remains performant as the library grows.

**Acceptance Criteria:**
**AC 1: Paginated API**
- **Given** a total of 30 published articles.
- **When** the catalog is requested for page 1.
- **Then** exactly 15 articles are returned.
**AC 2: Pagination UI**
- **Given** multiple pages of results.
- **When** the user views the bottom of the list.
- **Then** a `ModernPagination` component (UX-DR7) is displayed with rounded buttons and a highlighted active page.

## Epic 4: Commerce Flow & Real-time Stock
Goal: Implement the high-stakes purchase flow and dynamic stock updates.
FRs covered: FR-3.1, FR-3.2, FR-3.3, FR-3.4, FR-3.5, FR-3.6

### Story 4.1: Purchase Execution Flow
As an Authenticated User,
I want to purchase an article by clicking a button,
So that I can acquire the content.

**Acceptance Criteria:**
**AC 1: Purchase API**
- **Given** a valid article UUID and a valid session JWT.
- **When** the purchase request is sent.
- **Then** the system verifies `quantity > 0`.
- **And** decrements the quantity by 1 in the `articles` table (simulated purchase).
- **And** creates a record in the `orders` table (Article ID, User Email, Username).
- **And** returns a success response.
**AC 2: Stock-Out Prevention**
- **Given** an article with `quantity = 0`.
- **When** a purchase request is sent.
- **Then** the system returns a `400 Bad Request` (Insufficient Stock).
- **And** no order is created.
**AC 3: Race Condition Handling (Adversarial Fix)**
- **Given** an article with `quantity = 1`.
- **When** two concurrent purchase requests are sent at the exact same time.
- **Then** only one request succeeds.
- **And** the second request returns a "Sold Out" error.

### Story 4.2: Dynamic Stock UI (UX-DR5, UX-DR8)
As a Visitor or User,
I want to see the stock status update in real-time without refreshing,
So that I know exactly when an article becomes unavailable.

**Acceptance Criteria:**
**AC 1: Polling Mechanism**
- **Given** the article detail or catalog page is open.
- **When** the system triggers a re-fetch every 5 seconds (SWR/setInterval).
- **Then** the current quantity is updated in the UI.
**AC 2: StockLabel Implementation**
- **Given** a stock quantity.
- **When** `quantity > 0`, the `StockLabel` (UX-DR5) is Green (#22c55e).
- **When** `quantity = 0`, the `StockLabel` (UX-DR5) is Red (#ef4444).
**AC 3: Stock Update**
- **Given** a status change from Available $\rightarrow$ Sold Out.
- **When** the polling update occurs.
- **Then** the label color changes immediately to reflect the new status.

### Story 4.3: Purchase Action Guard & "Sold Out" UX
As a Visitor,
I want the purchase button to be disabled and clearly marked as "Sold Out" when quantity is zero,
So that I don't attempt a purchase that will fail.

**Acceptance Criteria:**
**AC 1: Purchase Button State**
- **Given** an article with `quantity = 0`.
- **When** the article page is rendered.
- **Then** the "Purchase" button is either hidden or disabled.
- **And** a blocking "Sold Out" notification is displayed.
**AC 2: Unauthenticated Purchase Redirect**
- **Given** an unauthenticated visitor.
- **When** they click "Purchase" on an available article.
- **Then** the system redirects them to Login with the current URL as `redirect_to`.

### Story 4.4: Accessibility & Final Polish (UX-DR10, UX-DR11)
As a User,
I want the entire commerce and catalog experience to be accessible and responsive,
So that I can use the site regardless of my device or abilities.

**Acceptance Criteria:**
**AC 1: Contrast Compliance**
- **Given** the stock labels (Red/Green).
- **When** checked against white text.
- **Then** the contrast ratio is $\ge 4.5:1$.
**AC 2: Keyboard Navigation**
- **Given** the catalog and purchase buttons.
- **When** using only the Tab and Enter keys.
- **Then** all primary actions are fully accessible.
**AC 3: ARIA Labels**
- **Given** the "Sold Out" and "Available" labels.
- **When** read by a screen reader.
- **Then** the labels have appropriate ARIA descriptions.

### Story 4.5: Accessing Purchased Content
As an Authenticated User,
I want to access the full content of an article I have purchased,
So that I can actually read the academic piece.

**Acceptance Criteria:**
**AC 1: Purchase Verification API**
- **Given** an article UUID and a valid session JWT.
- **When** the system checks the `orders` table for a record matching the User ID and Article ID.
- **Then** it returns "Authorized" if a record exists, and "Unauthorized" otherwise.
**AC 2: Content Display Logic**
- **Given** the article detail page.
- **When** a user has purchased the article.
- **Then** the full `content` is displayed.
- **When** a user has NOT purchased the article.
- **Then** only a summary or snippet is displayed, and the "Purchase" button is shown.
