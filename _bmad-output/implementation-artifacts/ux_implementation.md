# UX Implementation Specification: Academic TDD Article Manager

This document translates the visual identity and experience design into a technical implementation blueprint for the development team. It bridges the gap between the UX Plan and the final Next.js code.

## 1. Visual Identity & Global Styles
All styles must be implemented using **Tailwind CSS** with a **Semantic Token System** to support both Light and Dark modes.

### 1.1 Semantic Color Tokens
Instead of hard-coded colors, use the following mapping.

| Token | Light Mode (Default) | Dark Mode | Usage |
| :--- | :--- | :--- | :--- |
| `bg-background` | `#ffffff` | `#0f172a` (Slate 900) | Main page background |
| `bg-surface` | `#f8fafc` | `#1e293b` (Slate 800) | Cards, sidebars, input fields |
| `text-main` | `#1e293b` | `#f1f5f9` (Slate 100) | Default body and heading text |
| `text-muted` | `#64748b` | `#94a3b8` | Secondary text, placeholders |
| `accent-primary`| `#2563eb` | `#3b82f6` | Primary buttons, active nav, highlights |
| `accent-success`| `#22c55e` | `#4ade80` | "Available" stock labels |
| `accent-danger` | `#ef4444` | `#f87171` | "Sold Out" stock labels / Errors |

### 1.2 Typography & Layout
- **Font Stack**: `Inter, system-ui, sans-serif`
- **Spacing Base**: `4px` (Tailwind `1` unit = `0.25rem` = `4px`).
- **Border Radius**: `0.5rem` (Tailwind `rounded-lg`).

---

## 2. Component Specifications

### 2.1 `ArticleCard`
- **UI Elements**: Thumbnail (16/9), Title (`text-main`, semi-bold), `StockLabel`.
- **Interactions**: `shadow-sm` $\rightarrow$ `shadow-md` transition on hover.

### 2.2 `StockLabel`
- **Available**: `bg-accent-success` with white text.
- **Sold Out**: `bg-accent-danger` with white text.
- **Visuals**: Pill-shaped (`rounded-full`), small padding.

### 2.3 `FluidSearch`
- **Behavior**: Trigger results grid update.
- **Empty State (`SearchEmptyState`)**: When no results match, replace the grid with:
  - A friendly "No articles found" message.
  - A "Clear all filters" primary button.
  - A "Suggested Articles" small grid (3 items) to prevent a dead-end.

### 2.4 `ModernPagination`
- **Active State**: `bg-accent-primary` with white text.
- **Inactive State**: `bg-surface` with `text-main`.

### 2.5 `NotFoundPage` (The 404 Experience)
- **Purpose**: Handle invalid routes without frustrating the user.
- **UI Elements**:
  - **Visual**: Centered layout, large `404` in `text-accent-primary`.
  - **Message**: "We couldn't find the page you're looking for."
  - **Primary CTA**: "Return to Catalog" button (`bg-accent-primary`).
  - **Recovery**: A "Featured Articles" section below the CTA to redirect user intent.
- **Security**: Static route. No echoing of requested URL to prevent XSS.

---

## 3. Page & Route Mapping

| Route | User Story | UX Goal | Key Components |
| :--- | :--- | :--- | :--- |
| `/` (Home/Catalog) | 3.1, 3.2, 3.3, 3.4 | Discovery | `FluidSearch`, `ArticleCard`, `ModernPagination`, `SearchEmptyState` |
| `/article/[id]` | 4.2, 4.3, 4.5 | Purchase | `StockLabel`, "Purchase" Button, Content Viewer |
| `/login` | 1.3, 4.3 | Access | Centered form, Error notifications |
| `/register` | 1.2 | Onboarding | Form validation, Success state |
| `/admin` | 2.5, 2.6 | Control | **Sidebar Nav**, Data tables, Dashboard Summary |
| `/admin/articles` | 2.1, 2.2 | Curation | Article List Table, "Add Article" Modal |
| `/admin/articles/[id]`| 2.1, 2.3, 2.4 | Edit | Status toggles, Quantity input, Taxonomy tags |
| `/[...slug]` | N/A | Recovery | `NotFoundPage` |

---

## 4. State & Interaction Logic

### 4.1 Real-time Stock Polling
- **Mechanism**: SWR/setInterval (5s).
- **Transition**: `accent-success` $\rightarrow$ `accent-danger` via CSS fade. "Purchase" button $\rightarrow$ `disabled`.

### 4.2 Purchase Flow States
- **Idle** $\rightarrow$ **Processing** (Spinner) $\rightarrow$ **Success** (Toast) or **Error** (Inline).

### 4.3 Dark Mode Toggle
- **Trigger**: Switch in Header.
- **Implementation**: Toggle `class="dark"` on `<html>` element. All colors use semantic tokens (e.g., `bg-background` maps to different hex in light/dark).

---

## 5. Accessibility (A11y) Floor
- **Contrast**: $\ge 4.5:1$ for all labels in both Light and Dark modes.
- **Keyboard**: Tab order: Search $\rightarrow$ Articles $\rightarrow$ Pagination.
- **ARIA**: `aria-label` for all stock status and search inputs.
