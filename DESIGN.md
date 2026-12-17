---
name: Encore Supplies — Architectural Industrial Packaging
colors:
  bg-obsidian: "#0B0C0E"
  bg-surface: "#121418"
  bg-elevated: "#1A1D24"
  bg-alabaster: "#F4F2EC"
  bg-paper: "#FBFAF7"
  ink-light: "#F4F2EC"
  ink-muted: "#A6ADB8"
  ink-dim: "#8A929D"
  ink-dark: "#111317"
  ink-dark-muted: "#484E59"
  accent-copper: "#C97E4B"
  accent-copper-bright: "#E49B68"
  accent-copper-deep: "#9A592E"
typography:
  display:
    fontFamily: "Syne"
    weights: [600, 700, 800]
    tracking: "-0.032em"
  body:
    fontFamily: "Plus Jakarta Sans"
    weights: [400, 500, 600, 700]
  mono:
    fontFamily: "JetBrains Mono"
    weights: [400, 500, 600]
radii:
  xs: "2px"
  sm: "4px"
  md: "8px"
spacing:
  container: "1360px"
  gutter: "clamp(20px, 4vw, 56px)"
---

# Encore Supplies — DESIGN.md

## 1. Overview
High-authority industrial luxury web presence for **Encore Supplies**, an end-to-end packaging production and supply partner serving boutique launches (500 units) through global conglomerates (10M+ units). The interface combines Swiss structural precision with tactile materiality (matte paperboard, basalt stone, brushed copper foil).

## 2. Color System
- **Alternating Rhythm**: Deep Obsidian Carbon (`#0B0C0E`) hero, scale engine, engineering pipeline, and contact band alternating with crisp Alabaster (`#F4F2EC`) Packaging Studio, Confidential Programmes, and Client Reviews sections.
- **Signature Metallic Accent**: Brushed Copper (`#C97E4B` / `#E49B68` on dark, `#9A592E` on light) used sparingly for eyebrows, active scale indicators, primary CTAs, focus rings, and hairline progress telemetry.
- **WCAG AA+ Legibility**: All secondary dark-surface text remains at or above `#8A929D` on `#0B0C0E` (>6:1 contrast).

## 3. Typography
- **Display (`Syne`)**: Distinct wide architectural display font for `h1`–`h3` and brand wordmark; applies `text-wrap: balance` and tight tracking (`-0.03em` to `-0.04em`).
- **UI & Editorial Body (`Plus Jakarta Sans`)**: Clean geometric readability at `15px–18px` with `1.62–1.68` line-height.
- **Technical Specs (`JetBrains Mono`)**: Used strictly for product codes (`ENC-01`), MOQs, tolerances, NDA classifications, and certifications.

## 4. Spatial Composition & Photography
- Equal left/right container edges (`1360px` max, fluid gutters).
- Hero owns the first viewport cleanly (`min-height: calc(100svh - 76px)`) with unobstructed full-bleed studio photography (no floating text clutter plastered over hero imagery).
- Studio product photography drives every card and case dossier on cohesive dark basalt grounds.

## 5. Motion & Micro-Interactions
- **Orchestrated Hero Entrance**: Single staggered load reveal (`[data-enter]`) on initial page load.
- **Dealt Interactive Moments**: (1) Interactive 500 → 10M+ Production Scale Engine scrubber; (2) Slide-over Spec Inspector & Live Brief Configurator with dynamic routing calculation and direct email/WhatsApp dispatch.
- **Quiet Physical Feedback**: Linked cards lift `3px` with subtle pointer spotlight sheen; photography scales `1.03` inside overflow-hidden frames; primary nav links draw copper underlines on hover; scroll progress hairline tracks depth.
- **Accessibility**: All motion honors `@media (prefers-reduced-motion: reduce)`.

## 6. Do's and Don'ts
- **Do** preserve strict NDA confidentiality framing across all case dossiers and client reviews.
- **Do** maintain ≥44px touch targets on interactive controls and crisp `:focus-visible` copper outlines.
- **Don't** introduce purple/neon glows, gradient text fills, grid-line backgrounds, over-nested cards, or overlay text boxes cluttering hero photography.
