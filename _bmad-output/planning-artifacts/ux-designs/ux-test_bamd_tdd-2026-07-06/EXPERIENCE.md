---
title: Academic TDD Article Manager - Experience Specification
status: final
updated: 2026-07-06
sources:
  - ../spec/spec-article-manager-tdd/SPEC.md
  - ../spec/spec-article-manager-tdd/capabilities.md
---

# EXPERIENCE: Academic TDD Article Manager

## Foundation
- **Form-Factor**: Web (Responsive). Optimized for Desktop and Mobile browsers.
- **UI System**: Tailwind CSS + shadcn/ui (modern, accessible, and fast development).
- **Visual Reference**: `DESIGN.md`

## Information Architecture
- **Public Catalog**: Home $\rightarrow$ Search/Filter $\rightarrow$ Article Detail $\rightarrow$ Purchase.
- **Admin Dashboard**: Dashboard $\rightarrow$ Article Management $\rightarrow$ Order Tracking.
- **Auth Flow**: Account Creation $\rightarrow$ Login $\rightarrow$ Session (JWT).

## Voice and Tone
**Professional, Direct, and Transparent.**
The system communicates status clearly (e.g., "Sold Out" instead of "Currently Unavailable") to minimize user frustration and maximize clarity.

## Component Patterns

### Dynamic Stock Polling
- **Behavior**: The article quantity and status labels are updated via client-side polling (e.g., SWR or `setInterval` every 5 seconds).
- **Trigger**: The component re-fetches the current quantity from the API.
- **Visual Transition**: The change from "Available" to "Sold Out" is handled with a smooth CSS transition (opacity/color fade) to avoid jarring visual jumps.

### Fluid Search
- **Behavior**: Real-time text input with an integrated search icon.
- **Interaction**: The search triggers a fast transition to the results grid, utilizing a "fluid" loading state (e.g., skeleton screens) to maintain perceived performance.

### Modern Pagination
- **Behavior**: Clicking a page number triggers a partial page update.
- **UX**: The current page is clearly marked; navigation is seamless and doesn't require a full browser refresh.

## State Patterns
- **Available State**: Label is `{colors.success}`, "Purchase" button is enabled.
- **Sold Out State**: Label is `{colors.danger}`, "Purchase" button is disabled.
- **Auth State**:
    - **Unauthenticated**: Can browse articles; "Purchase" button redirects to Login.
    - **Authenticated**: Can purchase and manage account.
    - **Admin**: Can access the management dashboard.

## Interaction Primitives
- **Purchase Action**: 
    - Click "Purchase" $\rightarrow$ Instant "Processing" state $\rightarrow$ Success/Error notification.
- **Status Transition**: Fluid transition between stock states to ensure the user perceives the "dynamic" nature of the site.

## Key Flows

### The "Quick Acquisition" Journey (Alex)
1. **Discovery**: Alex lands on the home page and sees a modern grid of articles.
2. **Search**: Alex uses the fluid search bar to find "TDD Basics." Results appear instantly.
3. **Verification**: Alex opens the article detail. The stock label is **Green (Available)**.
4. **Action**: Alex clicks "Purchase." The system verifies JWT auth, checks `quantity > 0`, and decrements stock.
5. **Climax**: Alex stays on the page. The polling mechanism triggers. The label fluidly transitions to **Red (Sold Out)** as the last copy is gone. Alex sees the update without refreshing the page.

## Accessibility Floor
- **Contrast**: Stock labels (Red/Green) must maintain a 4.5:1 contrast ratio against white text.
- **Keyboard Nav**: Pagination and Purchase buttons must be fully accessible via Tab and Enter.
- **Screen Readers**: "Sold Out" and "Available" labels must have appropriate ARIA labels for non-visual users.
