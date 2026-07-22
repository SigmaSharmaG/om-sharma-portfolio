---
name: Aureic Editorial
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#d2c5b1'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#9b8f7d'
  outline-variant: '#4e4637'
  surface-tint: '#f0bf5c'
  primary: '#f0bf5c'
  on-primary: '#412d00'
  primary-container: '#c89b3c'
  on-primary-container: '#4b3500'
  inverse-primary: '#7b5900'
  secondary: '#c6c6c7'
  on-secondary: '#2f3131'
  secondary-container: '#454747'
  on-secondary-container: '#b4b5b5'
  tertiary: '#c7c6c6'
  on-tertiary: '#303031'
  tertiary-container: '#a2a2a2'
  on-tertiary-container: '#383939'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdea4'
  primary-fixed-dim: '#f0bf5c'
  on-primary-fixed: '#261900'
  on-primary-fixed-variant: '#5d4200'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#e3e2e2'
  tertiary-fixed-dim: '#c7c6c6'
  on-tertiary-fixed: '#1b1c1c'
  on-tertiary-fixed-variant: '#464747'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 15px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style
The design system is engineered for high-end photography studio management, blending the functional precision of professional tools like Adobe Lightroom with the editorial elegance of luxury fashion publications. The brand personality is prestigious, sophisticated, and authoritative, designed to act as a silent frame for high-resolution visual content.

The aesthetic follows an **Editorial Minimalism** approach. It utilizes a deep, monochromatic base to allow the photography to provide the primary "color" of the interface. Key hallmarks include expansive negative space, razor-thin gold accents that signify premium status, and a structured layout that feels both systematic and curated. The goal is to evoke the feeling of an exclusive gallery back-office—highly efficient but impeccably styled.

## Colors
The palette is rooted in a deep "Matte Black" (#0E0E0E) to minimize eye strain and maximize the perceived contrast of uploaded imagery. Surfaces use a slightly elevated "Deep Charcoal" (#111111) to create subtle depth without breaking the dark aesthetic.

**Premium Gold (#C89B3C)** is used exclusively for high-intent actions, active states, and focus indicators. It should be applied sparingly—like a foil stamp on a physical portfolio—to maintain its sense of value. Secondary text is rendered in soft grays to establish a clear information hierarchy, while primary data and labels remain crisp white for maximum legibility.

## Typography
The typography system uses a high-contrast pairing to balance artistic expression with functional utility. 

**Playfair Display** is reserved for high-level headings and page titles, providing an editorial, "vogue" feel. For all UI elements, data tables, and body copy, **Hanken Grotesk** offers a sharp, contemporary sans-serif experience that ensures clarity at small sizes. 

Use the `label-sm` style for table headers and category tags, always in uppercase with slight letter spacing to mimic high-end fashion branding.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy within a 1440px max-width container, centered on the screen. This ensures the portfolio management experience feels structured and deliberate. 

A 12-column system is used for dashboard layouts, while individual asset galleries use a fluid masonry grid. Spacing is generous; use the 40px `margin-desktop` to give elements breathing room, preventing the interface from feeling "cramped" or overly technical. 
- **Desktop:** 12 columns, 24px gutters, 40px margins.
- **Tablet:** 8 columns, 16px gutters, 24px margins.
- **Mobile:** 4 columns, 16px gutters, 16px margins.

## Elevation & Depth
In this design system, depth is achieved through **Tonal Layers** and **Low-Contrast Outlines** rather than heavy shadows. 

1.  **Base Layer:** The Matte Black background (#0E0E0E).
2.  **Surface Layer:** Deep Charcoal cards (#111111) with a 1px border in a muted gold (`rgba(200, 155, 60, 0.2)`).
3.  **Floating Elements:** Command palettes and dropdowns use a **Glassmorphism** effect—a subtle backdrop-blur (12px) over a semi-transparent charcoal to maintain a sense of lightness and modern tech-sophistication.

Shadows, when used, are "Ambient Shadows": extremely soft, 15% opacity black with a 30px blur, used only on active modals to lift them off the page.

## Shapes
The shape language is defined by **Rounded (0.5rem / 8px - 14px)** corners. While the overall aesthetic is sharp and editorial, the 14px radius on cards and containers provides a modern, "Apple-esque" approachability that softens the heavy black palette.

- **Standard Buttons/Inputs:** 8px radius.
- **Content Cards/Modals:** 14px radius.
- **Image Thumbnails:** 4px radius (to maintain a crisp photographic edge).

## Components
### Buttons
Primary buttons use a solid Gold (#C89B3C) background with black text. Secondary buttons are ghost-style with a 1px gold border and white text. All buttons feature a 300ms transition on hover, subtly increasing border opacity.

### Modern Cards
Cards utilize the 14px roundedness. They feature no fill (transparent) with a thin 1px gold border, or a solid Charcoal (#111111) fill when containing complex data. Hovering over an image card should trigger a 1px solid gold stroke.

### Command Palette
The search/command palette is the primary navigation tool. It uses a 20% transparent charcoal background with a high-density backdrop blur (20px) and a centered, playfair-serif search input.

### Professional Tables
Tables are borderless between rows, using only a subtle horizontal separator (`rgba(255,255,255,0.05)`). Headers are `label-sm` (uppercase gold or gray) to separate metadata from the primary content.

### Inputs & Selection
Input fields are "underlined" or have a very subtle charcoal fill. Checkboxes and radio buttons use the gold primary color for the "checked" state, featuring a custom thin-stroke checkmark icon.