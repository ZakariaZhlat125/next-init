---
name: Neon Protocol
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#38393a'
  surface-container-lowest: '#0c0f0f'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#282a2b'
  surface-container-highest: '#333535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#2f3131'
  outline: '#849495'
  outline-variant: '#3a494b'
  surface-tint: '#00dbe7'
  primary: '#e1fdff'
  on-primary: '#00363a'
  primary-container: '#00f2ff'
  on-primary-container: '#006a71'
  inverse-primary: '#00696f'
  secondary: '#ecb1ff'
  on-secondary: '#520070'
  secondary-container: '#d05bff'
  on-secondary-container: '#480063'
  tertiary: '#f9f6ff'
  on-tertiary: '#302f39'
  tertiary-container: '#dcd9e5'
  on-tertiary-container: '#605e69'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#74f5ff'
  primary-fixed-dim: '#00dbe7'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#f9d8ff'
  secondary-fixed-dim: '#ecb1ff'
  on-secondary-fixed: '#320046'
  on-secondary-fixed-variant: '#75009e'
  tertiary-fixed: '#e4e1ed'
  tertiary-fixed-dim: '#c8c5d1'
  on-tertiary-fixed: '#1b1b23'
  on-tertiary-fixed-variant: '#47464f'
  background: '#121414'
  on-background: '#e2e2e2'
  surface-variant: '#333535'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Space Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.1em
  code-sm:
    fontFamily: Space Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin: 32px
---

## Brand & Style

This design system is engineered for high-performance, futuristic environments. It draws heavily from **Cyberpunk** and **Glassmorphism**, creating a high-contrast digital workspace that feels both immersive and high-tech. The aesthetic is defined by deep space backgrounds, glowing interactive terminals, and semi-transparent data layers.

The emotional response should be one of "sophisticated edge"—it is precise, energetic, and visually striking. This is achieved through the tension between the dark, void-like background and the sharp, neon-lit interactive elements.

## Colors

The palette centers on a "Deep Space" foundation with high-energy neon accents. 

- **Backgrounds:** Use `#0a0a12` as the absolute base. For layered surfaces, use semi-transparent overlays of the base color to maintain depth.
- **Primary (Cyan):** Used for critical data highlights, active states, and primary calls to action. It represents "system flow."
- **Secondary (Purple):** Used for secondary interactions, decorative accents, and status indicators. It represents "system energy."
- **Functional Colors:** Success states utilize a saturated lime green; error states utilize a hot magenta.
- **Gradients:** Use linear 45-degree gradients transitioning from Purple to Cyan for "hero" moments and premium UI states.

## Typography

The typography system balances technical precision with modern readability.

- **Headlines:** Space Grotesk provides a geometric, futuristic feel with its distinct "tech" character shapes. Use it for large titles and section headers.
- **Body:** Hanken Grotesk ensures maximum legibility for dense information, maintaining a clean and professional appearance.
- **Technical/Labels:** Space Mono is used for metadata, status tags, and micro-copy to reinforce the "terminal" aesthetic.
- **Styling:** Headings should occasionally use a subtle outer glow (0px 0px 8px) in the primary color for high-impact screens.

## Layout & Spacing

This design system utilizes a **12-column fluid grid** for desktop and a **4-column grid** for mobile. 

- **The Grid:** A subtle, low-opacity (2%) cyan grid pattern should be visible in the background of large sections to emphasize the technical nature of the layout.
- **Rhythm:** An 8px base unit drives all padding and margins. 
- **Containment:** Layouts should feel expansive. Use wide margins (32px+) on desktop to allow components to "breathe" like floating modules in a void.
- **Responsiveness:** On mobile, components stack vertically, and background "glimmer" effects are reduced to ensure performance.

## Elevation & Depth

Depth is created through **Glassmorphism** and light-based hierarchy rather than traditional physical shadows.

- **Planes:** Surfaces are semi-transparent (Background: #0a0a12 at 60-80% opacity) with a `backdrop-filter: blur(12px)`.
- **Borders:** All containers must have a thin 1px border. Use a linear gradient border (Top-left: White at 20% to Bottom-right: Cyan at 40%).
- **Glow:** Active or elevated elements (like hovered cards) should emit a "neon drop shadow"—a soft, diffused glow of the Primary or Secondary color (e.g., `0px 0px 20px rgba(0, 242, 255, 0.3)`).
- **Z-Axis:** Higher elevation levels are indicated by increased transparency and stronger backdrop blurs.

## Shapes

The shape language is "Calculated Softness." Elements are predominantly rectangular to maintain a technical feel, but corners are softened to 8px-12px to feel modern and accessible.

- **Primary Radius:** 8px for buttons and inputs.
- **Container Radius:** 12px for cards and modals.
- **Decorative:** Small 45-degree "clipped corner" accents can be used on decorative tags to emphasize the cyberpunk influence.

## Components

### Buttons
- **Primary:** Solid Cyan fill with black text. On hover, add a 12px Cyan outer glow.
- **Ghost:** Transparent background with 1px Cyan border. On hover, fill with 10% Cyan opacity.
- **Icon Buttons:** Use square containers with slightly rounded corners (4px).

### Input Fields
- Dark, semi-transparent background (10% white overlay).
- Bottom-border only (2px) or full thin border (1px).
- Active state: Border changes to Cyan with a subtle inner glow.

### Cards
- Standard: 12px radius, 1px gradient border, 15px backdrop blur.
- Content inside cards should be aligned to a strict internal 16px or 24px padding.

### Chips & Tags
- Used for status. High-saturation background at 15% opacity with 100% opacity text.
- Example: "Online" tag uses Cyan text on a dark cyan background.

### Interactive Elements
- **Checkboxes/Radios:** Use sharp geometric shapes. Selected state should "pulse" with a subtle glow.
- **Progress Bars:** Use striped "hazard" patterns in low-opacity Cyan for loading states.