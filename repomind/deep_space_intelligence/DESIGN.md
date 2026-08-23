---
name: Deep Space Intelligence
colors:
  surface: '#0f131e'
  surface-dim: '#0f131e'
  surface-bright: '#353945'
  surface-container-lowest: '#0a0e19'
  surface-container-low: '#171b27'
  surface-container: '#1b1f2b'
  surface-container-high: '#262a36'
  surface-container-highest: '#313441'
  on-surface: '#dfe2f2'
  on-surface-variant: '#c7c4d7'
  inverse-surface: '#dfe2f2'
  inverse-on-surface: '#2c303c'
  outline: '#908fa0'
  outline-variant: '#464554'
  surface-tint: '#c0c1ff'
  primary: '#c0c1ff'
  on-primary: '#1000a9'
  primary-container: '#8083ff'
  on-primary-container: '#0d0096'
  inverse-primary: '#494bd6'
  secondary: '#4cd7f6'
  on-secondary: '#003640'
  secondary-container: '#03b5d3'
  on-secondary-container: '#00424e'
  tertiary: '#4edea3'
  on-tertiary: '#003824'
  tertiary-container: '#00885d'
  on-tertiary-container: '#000703'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#acedff'
  secondary-fixed-dim: '#4cd7f6'
  on-secondary-fixed: '#001f26'
  on-secondary-fixed-variant: '#004e5c'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#0f131e'
  on-background: '#dfe2f2'
  surface-variant: '#313441'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  code-md:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '450'
    lineHeight: '1.6'
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 0.25rem
  sm: 0.5rem
  md: 1rem
  lg: 1.5rem
  xl: 2.5rem
  gutter: 1rem
  margin-mobile: 1rem
  margin-desktop: 2rem
---

## Brand & Style

This design system targets developers and engineering leaders who require a high-density, high-performance environment for codebase analysis. The brand personality is **intelligent, precise, and futuristic**, evoking the feeling of a sophisticated command center rather than a standard SaaS tool.

The visual style is a fusion of **Glassmorphism** and **Corporate Modernism**. It utilizes deep obsidian surfaces, translucent overlays, and vibrant "cyber" accents to create a sense of depth and technical sophistication. The aesthetic borrows the rigorous spacing of Vercel, the refined interactions of Linear, and the functional density of a premium IDE. 

Key visual drivers:
- **Atmospheric Depth:** Layers are defined by varying levels of transparency and background blurs rather than flat color shifts.
- **Luminescent Accents:** High-energy colors are used sparingly for focus, mirroring the "glow" of a terminal or IDE syntax highlighting.
- **High-Density Utility:** Information is packed tightly but remains legible through strict mathematical spacing.

## Colors

The palette is rooted in a "Deep Space" dark mode. The primary background is nearly black, providing maximum contrast for the electric accent colors.

- **Primary (Electric Indigo):** Used for primary actions, active states, and brand-critical elements.
- **Secondary (Cyber Cyan):** Used for secondary highlights, AI-generated insights, and data visualization.
- **Surface Strategy:** Surfaces use `#0b0f1a` with varying levels of opacity. Glass effects are achieved using `rgba(11, 15, 26, 0.7)` with a `20px` background blur.
- **Gradients:** Mesh gradients should blend Electric Indigo and Cyber Cyan with deep purples to create "nebula" backgrounds for empty states or hero sections.
- **Status:** Use Tertiary (Emerald) for success, `#f43f5e` for errors/alerts, and `#f59e0b` for warnings.

## Typography

The typography system prioritizes legibility in high-density environments. 

- **Inter** is the workhorse for all UI elements, providing a clean, neutral foundation that feels modern and professional.
- **JetBrains Mono** is utilized for code snippets, terminal outputs, and "metadata labels" (e.g., commit hashes, file paths) to emphasize the technical nature of the platform.
- **Weight Strategy:** Use Medium (500) for interactive elements and Semibold (600) for hierarchy. Avoid Bold except for large display headings to maintain a "sleek" technical feel.
- **Scale:** On mobile, `display-lg` should scale down to `32px` and `headline-lg` to `24px` to prevent layout breaking.

## Layout & Spacing

This design system uses a **Fluid Grid** model with a strict 4px baseline rhythm.

- **Desktop:** 12-column grid with a maximum content width of 1440px. Gutters are fixed at 16px to maintain high information density.
- **Sidebar/Panel Logic:** Uses a fixed-width left navigation (240px) and a collapsible right "Inspector" panel (320px). The central workspace is fluid.
- **Density:** Padding within components (cards, list items) should favor `sm` (8px) and `md` (16px) to allow more data on screen.
- **Mobile:** Reflows to a single-column layout. Horizontal margins are reduced to 16px. Sidebars transform into bottom sheets or full-screen overlays.

## Elevation & Depth

Depth is communicated through **Tonal Layering** and **Glassmorphism** rather than traditional drop shadows.

- **Level 0 (Base):** Background color `#030712`.
- **Level 1 (Cards/Panels):** Surface `#0b0f1a` with a 1px solid border of `rgba(255, 255, 255, 0.08)`.
- **Level 2 (Modals/Popovers):** Glass effect. `rgba(15, 23, 42, 0.8)` background with a `24px` backdrop-blur. 
- **Glowing Borders:** For active AI states or primary highlights, use a `1px` gradient border (Electric Indigo to Cyber Cyan) with a subtle `4px` outer glow (spread: 0, blur: 8px, color: primary-50).
- **Shadows:** Use only one shadow type: a "Deep Ambient" shadow for floating elements—`0 20px 40px rgba(0, 0, 0, 0.4)`.

## Shapes

The shape language is **Soft (0.25rem)**, reflecting the precision of an IDE.

- **Buttons & Inputs:** `4px` (rounded-sm) for a sharp, technical look.
- **Cards & Large Containers:** `8px` (rounded-lg) to provide a subtle distinction from small UI elements.
- **AI Bubbles/Chips:** `100px` (pill) only for status indicators or specific "AI Suggestion" tags to differentiate them from standard structural elements.
- **Icons:** Use a 1.5px stroke weight with a 2px corner radius for icon metaphors to match the UI.

## Components

- **Buttons:** 
    - *Primary:* Solid Electric Indigo. No gradient. 
    - *Secondary:* Ghost style with the 1px white-alpha border. 
    - *Action:* On hover, buttons should gain a subtle "inner glow" or "shine" effect.
- **Cards:** High-density. Headers use `label-sm` (JetBrains Mono) for category titles. Borders are mandatory to define edges against the dark background.
- **Input Fields:** Darker than the surface (`#05070a`). Focus state uses a 1px Cyber Cyan border with a matching 2px outer glow.
- **Code Block:** Background is always `#030712`. Syntax highlighting should use a custom theme based on Indigo, Cyan, and Emerald.
- **Chips/Badges:** Monospaced text. Backgrounds are low-opacity versions of the status color (e.g., 10% Emerald for a "Success" badge).
- **Navigation:** Vertical sidebar with "Active" states indicated by a 2px vertical Indigo line on the left and a subtle background tint.
- **Scrollbars:** Custom thin (4px) scrollbars in `rgba(255, 255, 255, 0.1)` to minimize visual noise.