# Requirements Specification: Academic TDD Article Manager

## 1. Introduction
This project is an academic prototype designed to demonstrate the power and rigor of **Test-Driven Development (TDD)**. The application is a "Mini-Shop" for articles, focusing on the lifecycle of content and a simplified purchase flow.

## 2. User Personas
| Persona | Description | Key Goals |
| :--- | :--- | :--- |
| **Admin** | Content Manager & Order Validator | Manage articles, organize content, and confirm purchase requests. |
| **Visitor** | End Consumer | Browse articles, filter content, and request to purchase articles. |

## 3. Functional Requirements

### 3.1 Article Management (Admin Only)
- **FR-1.1: Create Article**: Ability to create a new article with a title, content, and initial status.
- **FR-1.2: Edit Article**: Ability to modify existing articles.
- **FR-1.3: Delete Article**: Ability to remove articles from the system.
- **FR-1.4: Status Workflow**: Manage article status transition (e.g., `Draft` $\rightarrow$ `Published`). Only `Published` articles are visible to visitors.

### 3.2 Content Organization & Discovery
- **FR-2.1: Categorization**: Assign articles to categories and tags.
- **FR-2.2: Dynamic Search**: Search for articles by keywords in title or content.
- **FR-2.3: Advanced Filtering**: Filter articles by categories, tags, or status.
- **FR-2.4: Pagination**: Display a fixed number of articles per page (default: 15) to optimize loading and UX.

### 3.3 Purchase Flow (Visitor $\rightarrow$ Admin)
- **FR-3.1: Purchase Request**: Visitors can request to purchase a `Published` article by providing their Name and Email.
- **FR-3.2: Order Management**: Admin can view all pending purchase requests.
- **FR-3.3: Purchase Confirmation**: Admin can confirm or reject a purchase request, updating the order status.

### 3.4 Access Control & Authentication
- **FR-4.1: Admin Authentication**: Secure access to the administration dashboard.
- **FR-4.2: Role-Based Access**: Restricted access to CRUD and Order Confirmation for non-admin users.
- **FR-4.3: Visitor Access**: Open access to the public article view and purchase forms.

## 4. Non-Functional Requirements

### 4.1 Technical Constraints
- **Frontend**: Next.js (App Router).
- **Backend/Database**: SQLite (Local file for production-like behavior, `:memory:` for automated tests).
- **Deployment**: Local prototype for academic presentation.

### 4.2 Quality & Methodology (The Academic Core)
- **TDD Process**: Every single feature must follow the Red-Green-Refactor cycle.
- **Sequential Implementation**: Work is driven by `user_stories.md`. A story cannot be started until its antecedent is validated as 'Green'.
- **Validation**: Each User Story must be verified by at least one End-to-End (E2E) test.

## 5. Out of Scope
- Real payment gateway integration (Stripe, PayPal, etc.).
- Complex user account management (Password resets, OAuth, etc.).
- High-scale infrastructure (Cloud hosting, Load balancers).
