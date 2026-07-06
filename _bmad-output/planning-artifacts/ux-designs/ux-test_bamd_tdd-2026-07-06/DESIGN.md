---
title: Academic TDD Article Manager - Visual Identity
status: final
updated: 2026-07-06
colors:
  primary: "#2563eb" # Modern Blue
  success: "#22c55e" # Green (Available)
  danger: "#ef4444" # Red (Sold Out)
  background: "#ffffff"
  surface: "#f8fafc"
  text: "#1e293b"
typography:
  main: "Inter, system-ui, sans-serif"
  heading: "Inter, system-ui, sans-serif"
rounded: "0.5rem"
spacing: "4px"
components:
  - name: "ArticleCard"
    description: "Modern e-commerce style card with image, title, and status label."
  - name: "StockLabel"
    description: "High-contrast pill label: Green for Available, Red for Sold Out."
  - name: "FluidSearch"
    description: "Text input with integrated search icon and smooth transition states."
  - name: "ModernPagination"
    description: "Minimalist page navigation with active state highlighting."
---

# DESIGN: Academic TDD Article Manager

## Brand & Style
The visual identity is "Modern E-Commerce." It draws inspiration from high-conversion platforms like Amazon and Alibaba, prioritizing clarity, trust, and a frictionless shopping experience. The aesthetic is clean, professional, and minimal, avoiding unnecessary ornamentation to keep the focus on the articles.

## Colors
The palette is built around a neutral base with high-impact semantic colors for stock status.
- **Primary**: `{colors.primary}` - Used for primary actions, buttons, and active navigation states.
- **Success**: `{colors.success}` - Reserved exclusively for "Available" stock labels.
- **Danger**: `{colors.danger}` - Reserved exclusively for "Sold Out" stock labels.
- **Backgrounds**: `{colors.background}` and `{colors.surface}` for a layered, airy feel.

## Typography
A clean, sans-serif stack (`{typography.main}`) is used throughout to ensure maximum readability across all screen sizes, following modern web standards.

## Layout & Spacing
The layout uses a responsive grid system.
- **Catalog**: A multi-column grid of ArticleCards.
- **Detail View**: Single column with a prominent feature image and a clear "Purchase" action area.
- **Spacing**: A consistent 4px base grid (`{spacing}`) ensuring a balanced and rhythmic layout.

## Components
### ArticleCard
A professional card featuring a thumbnail, article title, and the `{components.StockLabel}`. It uses a subtle hover elevation to indicate interactivity.

### StockLabel
A a pill-shaped label that provides immediate visual feedback on availability.
- **State: Available** $\rightarrow$ `{colors.success}` background with white text.
- **State: Sold Out** $\rightarrow$ `{colors.danger}` background with white text.

### FluidSearch
A search bar with a minimal text input and an integrated search icon. The transition from "idle" to "focused" is smooth and fluid.

### ModernPagination
A centered pagination bar with rounded buttons. The active page is highlighted in `{colors.primary}`.

## Do's and Don'ts
- **Do**: Use high contrast for the stock labels to ensure the user knows the status instantly.
- **Do**: Keep the background neutral to let the article content and status colors pop.
- **Don't**: Use complex gradients or heavy shadows; maintain a flat, modern "digital" look.
- **Don't**: Use a red color for anything other than "Sold Out" or critical errors to avoid confusing the user.
