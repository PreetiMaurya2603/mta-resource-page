---
name: Kinetic Professional
colors:
  surface: '#fff8f3'
  surface-dim: '#e1d9d1'
  surface-bright: '#fff8f3'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fbf2eb'
  surface-container: '#f5ece5'
  surface-container-high: '#efe7df'
  surface-container-highest: '#e9e1da'
  on-surface: '#1e1b17'
  on-surface-variant: '#3c4a45'
  inverse-surface: '#34302b'
  inverse-on-surface: '#f8efe8'
  outline: '#6c7a75'
  outline-variant: '#bbcac3'
  surface-tint: '#006b58'
  primary: '#006b58'
  on-primary: '#ffffff'
  primary-container: '#27c5a5'
  on-primary-container: '#004c3e'
  inverse-primary: '#4bddbc'
  secondary: '#a04100'
  on-secondary: '#ffffff'
  secondary-container: '#fe8443'
  on-secondary-container: '#682700'
  tertiary: '#5f5e5e'
  on-tertiary: '#ffffff'
  tertiary-container: '#b1afaf'
  on-tertiary-container: '#434242'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#6dfad7'
  primary-fixed-dim: '#4bddbc'
  on-primary-fixed: '#002019'
  on-primary-fixed-variant: '#005142'
  secondary-fixed: '#ffdbcc'
  secondary-fixed-dim: '#ffb693'
  on-secondary-fixed: '#351000'
  on-secondary-fixed-variant: '#7a2f00'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1b1b1c'
  on-tertiary-fixed-variant: '#474746'
  background: '#fff8f3'
  on-background: '#1e1b17'
  surface-variant: '#e9e1da'
typography:
  h1:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h1-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  h2:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.3'
  h3:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  caption:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.4'
    letterSpacing: 0.01em
  label-bold:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style

This design system embodies a high-performance, utilitarian aesthetic tailored for professional environments where clarity and speed of information processing are paramount. The brand personality is efficient, energetic, and precise, targeting a professional audience in SaaS, finance, or logistics.

The visual style is **Corporate Modern** with a focus on functional minimalism. It prioritizes high-contrast interactions and a structured information hierarchy to ensure the UI feels responsive and dependable. The emotional response should be one of focused confidence—providing a "no-friction" environment for complex tasks.

## Colors

The color palette uses a high-energy primary green to signal growth and action, balanced by a secondary orange for attention-grabbing accents or notifications. The neutral palette is grounded in a deep black for primary text and a cool gray for secondary metadata.

- **Primary Green (#27C5A5):** Used for primary actions, success states, and key brand moments.
- **Secondary Orange (#F47C3C):** Used for warnings, interactive highlights, and secondary call-to-actions.
- **Primary Black (#1F1F1F):** Reserved for high-contrast headlines and primary body text.
- **Text Secondary (#807A74):** Used for captions, labels, and less critical information.
- **Light Gray & Border (#ECEDF1, #E0E2E5):** Used for surface layering, input backgrounds, and structural containment.

## Typography

The typography system relies exclusively on **Inter**, a typeface designed for user interfaces. It provides a systematic and utilitarian feel that maintains exceptional legibility at various sizes.

Headlines (H1, H2) utilize a bold weight and tighter letter-spacing to create a strong visual anchor for page headers. H3 and Body text provide the core reading experience, with body text utilizing a generous line height (1.6) to improve readability in data-heavy layouts. Captions and labels are smaller and more compact, intended for auxiliary information and UI controls.

## Layout & Spacing

The layout is built on a **12-column fluid grid** for desktop and a **4-column grid** for mobile. The system uses a strict 4px baseline rhythm.

- **Desktop:** 12 columns, 24px gutters, and 48px side margins.
- **Tablet:** 8 columns, 24px gutters, and 32px side margins.
- **Mobile:** 4 columns, 16px gutters, and 16px side margins.

Horizontal spacing should always follow the `md` (16px) or `lg` (24px) increments for alignment of text blocks and components. Vertical spacing between sections should scale from `xl` (32px) on mobile to `xxl` (48px) on desktop to maintain white space.

## Elevation & Depth

This design system uses **Tonal Layers** and **Low-Contrast Outlines** to create depth rather than heavy shadows. This maintains the clean, professional aesthetic.

1.  **Level 0 (Background):** White (#FFFFFF).
2.  **Level 1 (Subtle Surface):** Light Gray (#ECEDF1). Used for sidebar backgrounds or secondary cards.
3.  **Level 2 (Interactive/Default):** White surfaces with a 1px Border (#E0E2E5).
4.  **Level 3 (Elevated):** Only used for dropdowns or modals. Uses a very soft, diffused shadow: `0 4px 12px rgba(31, 31, 31, 0.08)`.

Separation between components is primarily achieved through the Border color (#E0E2E5) rather than elevation, keeping the interface flat and efficient.

## Shapes

The shape language is **Soft** and professional. It avoids the playfulness of fully rounded corners in favor of a disciplined, slightly softened edge that feels modern yet serious.

- **Standard (0.25rem):** Buttons, Input Fields, Checkboxes.
- **Large (0.5rem):** Cards, Modals, Banners.
- **Extra Large (0.75rem):** Feature containers or large decorative elements.

## Components

### Buttons
- **Primary:** Background Primary Green (#27C5A5), Text White. 0.25rem border radius.
- **Secondary:** Border 1.5px Primary Black (#1F1F1F), Text Primary Black.
- **Ghost:** No background or border, Text Primary Green or Primary Black.

### Input Fields
- **Default:** White background, Border (#E0E2E5), Text Primary Black. 
- **Focus:** Border becomes Primary Green (#27C5A5) with a subtle 2px glow.

### Cards
- **Container:** White background, 1px Border (#E0E2E5), 0.5rem border radius.
- **Header:** Use H3 typography for titles and Text Secondary (#807A74) for metadata.

### Chips & Tags
- **Informational:** Background Light Gray (#ECEDF1), Text Primary Black, 0.25rem radius.
- **Status:** Light tint of Primary Green or Primary Orange with high-contrast text of the same hue.

### Lists
- Use 1px Border (#E0E2E5) as a separator between list items. Use 16px (md) padding for list item rows.