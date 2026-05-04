---
name: ChatGPT Chat Limit Bypass
description: Refined browser extension UI for interface experimentation and testing
colors:
  dark-navy: "#0b1220"
  off-white: "#e8eefc"
  slate-blue: "#93a4c7"
  teal-primary: "#12b8a5"
  cyan-primary: "#2fe6c9"
  red-error: "#ef4444"
  green-active: "#2fe6a6"
typography:
  body:
    fontFamily: '"Outfit", system-ui, -apple-system, sans-serif'
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  heading:
    fontFamily: '"Outfit", system-ui, -apple-system, sans-serif'
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.2px"
  label:
    fontFamily: '"Outfit", system-ui, -apple-system, sans-serif'
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "normal"
rounded:
  sm: "4px"
  md: "10px"
  full: "999px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "14px"
  lg: "18px"
components:
  button-primary:
    backgroundColor: "linear-gradient(135deg, {colors.teal-primary}, {colors.cyan-primary})"
    textColor: "{colors.dark-navy}"
    rounded: "{rounded.md}"
    padding: "12px 14px"
  badge-off:
    backgroundColor: "rgba(239, 68, 68, 0.1)"
    textColor: "{colors.red-error}"
    rounded: "{rounded.full}"
    padding: "{spacing.xs} 10px"
  badge-on:
    backgroundColor: "rgba(47, 230, 166, 0.1)"
    textColor: "{colors.green-active}"
    rounded: "{rounded.full}"
    padding: "{spacing.xs} 10px"
---

# Design System: ChatGPT Chat Limit Bypass

## 1. Overview

**Creative North Star: "The Technical Toolkit"**

This extension embodies precision and intentional design—a refined browser tool built for developers and testers who value both function and visual clarity. Every element serves a purpose; nothing is decorative or defaulted. The interface communicates confidence through restraint: muted backgrounds, purposeful color, and clean typography that respects the user's focus on their actual testing work.

The system rejects flashiness, unnecessary gradients, cluttered states, and generic SaaS aesthetics. Instead, it's understated, professional, and trustworthy—the kind of tool you'd reach for repeatedly.

**Key Characteristics:**
- Dark theme optimized for reduced eye strain during extended testing sessions
- Minimal color palette: neutral background, teal-to-cyan gradient accent, semantic status indicators
- Clear, concise typography hierarchy with strong weight contrast
- Purposeful motion and feedback without distraction
- No padding inflation, no card bloat, no unnecessary nesting

## 2. Colors

A restrained palette anchored by deep navy background, complemented by a teal-cyan gradient accent that signals action and confidence, with semantic red and green for status.

### Primary
- **Teal-to-Cyan Gradient** (#12b8a5 → #2fe6c9): Main call-to-action button, primary interactions. The gradient reads as vibrant and technical without feeling gamified or playful. Signals capability and precision.

### Neutral
- **Dark Navy Background** (#0b1220): Canvas for the entire UI. Reduces eye strain for developers working in dark environments; signals a "technical tool" aesthetic.
- **Off-White Text** (#e8eefc): Primary text, high contrast, legible. Warm-tinted white (slight blue cast) to avoid pure black-and-white harshness.
- **Slate-Blue Secondary** (#93a4c7): Secondary text, labels, hints. Enough contrast for accessibility; recedes without disappearing.

### Status (Semantic)
- **Red Error Indicator** (#ef4444): Bypass disabled or inactive. Soft tinted background (rgba 10%) with bold dot indicator.
- **Green Active Indicator** (#2fe6a6): Bypass enabled and running. Glow effect on the indicator dot.

### Named Rules
**The One-Accent Rule.** The teal-cyan gradient is the only vibrant color on the UI and appears only on the primary action button. Its rarity signals importance and refines the overall composition. All secondary states (badges, status, borders) use semantic colors or neutrals.

## 3. Typography

**Primary Font:** Outfit (with system-ui, -apple-system fallbacks)

**Character:** Clean, modern, sans-serif. Outfit carries a technical but approachable tone—confident without being cold, precise without being sterile.

### Hierarchy
- **Heading** (600 weight, 16px, -0.2px letter-spacing): Extension title "Chat Limit Bypass"; leads the interface.
- **Body** (400 weight, 13px, normal spacing): Button text, action labels.
- **Label** (500 weight, 11px, normal spacing): Subtitle ("Proof of Concept"), status messages, secondary information.

### Named Rules
**The Compact Hierarchy Rule.** Only three type sizes in use. Weight contrast (600 vs. 500 vs. 400) carries visual distinction; size steps are minimal. This prevents bloat and keeps the compact extension panel feeling intentional, not cramped.

## 4. Elevation

This system is **flat with semantic depth**. No drop shadows or ambient elevation; the entire interface lives on a single visual plane.

**Status indicators** (the pulsing dot in the badge) use a box-shadow glow (`0 0 10px rgba(..., 0.5)`) to signal liveliness and state. This is the only shadow in the system, and it's **structural** (communicates state), not ambient (creates depth).

The **button** has a subtle box-shadow (`0 8px 20px rgba(18, 184, 165, 0.25)`) to suggest confidence and forward-facing intent, reinforcing its role as the primary interaction.

### Named Rules
**The Purposeful-Shadow Rule.** Shadows are rare and semantic. They signal state (active badge glow) or intent (button elevation). Depth comes from color, contrast, and proximity; not shadow vocabulary.

## 5. Components

### Button: Primary
- **Shape:** Rounded medium (10px border-radius)
- **Style:** Teal-to-cyan gradient background, dark navy text, confident typography (600 weight, 13px)
- **Padding:** 12px horizontal, 14px vertical (compact, respects extension panel constraints)
- **Hover:** Subtle upward translate (1px), preserves shadow
- **Active:** Scale down slightly (98%), immediate feedback
- **Transition:** All properties, 0.2s ease, predictable and snappy

### Badge: Status Indicator
- **Shape:** Pill (border-radius 999px)
- **Style:** Background tint + semantic color (red 10% opacity, green 10% opacity) with matching text
- **Padding:** 6px vertical, 10px horizontal (compact)
- **Dot indicator:** 7px circle, matches badge text color, glows at 10px blur radius
- **States:** Off (red) and On (green), with glow effect differentiating active state
- **Transition:** All properties, 0.25s ease, smooth color/glow shift

### Container / Spacing
- **Padding:** 18px (outer container)
- **Gap between sections:** 10px (tight, purposeful rhythm)
- **Header layout:** Flex row, space-between; left side (title + subtitle) vs. right side (badge)
- **Content layout:** Flex column, 10px gap; button above status message

## 6. Do's and Don'ts

### Do:
- **Do** use the teal-cyan gradient exclusively for the primary action button. It's the visual anchor; its rarity matters.
- **Do** maintain the 3-tier type hierarchy (heading 16px, body 13px, label 11px). Weight contrast carries distinction, not size.
- **Do** keep padding and gaps tight (6–18px range). The extension lives in a compact space; respecting that constraint signals intentional design.
- **Do** use semantic colors (red/green) for status and feedback. They're instantly readable.
- **Do** animate interactions (hover, active) with ease-out curves and subtle transforms. Responsiveness builds confidence.
- **Do** test color contrast against the dark background. Off-white and slate-blue meet WCAG AA; never darken below that.

### Don't:
- **Don't** add decorative gradients, animations, or flourishes. Every motion earns its place (feedback, state, intent).
- **Don't** use the primary gradient outside the button. Its power is scarcity.
- **Don't** flatten or simplify the color palette. The dark background, off-white text, and accent gradient are the identity.
- **Don't** add drop shadows or depth effects beyond what's specified (button + badge glow). Avoid glassmorphism, neumorphism, or layered elevation.
- **Don't** introduce new icon sets, fonts, or third-party stylistics. Keep the system self-contained and focused.
- **Don't** add cards, containers, or wrappers "just because." Every container in the panel serves a visible function (header, content).
- **Don't** ignore `prefers-reduced-motion`. All transitions must respect the user's preference; provide instant feedback when motion is disabled.
- **Don't** create interfaces that feel generic, templated, or "AI-made." The anti-references (SaaS cream, flashy badges, modal-first design) should be absent.
