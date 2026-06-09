# Global Cinematic Animation & UI Upgrade Plan

Elevate **any page** to a cinematic, premium feel using GSAP + ScrollTrigger, Lenis smooth scroll, and a dynamic page-analysis engine — without touching existing design tokens or layout. The system is **fully project-agnostic**: it reads the actual DOM at runtime, classifies each section by semantic role, and applies the matching animation recipe automatically. No per-page animation code is required beyond dropping a `data-section` attribute on a wrapper element.

> **Scope:** This plan covers the global animation infrastructure (`src/lib/animation/`, `src/components/effects/`), the dynamic `usePageAnimator` engine, and how any feature page adopts animations incrementally. All existing hooks and effect components are preserved and extended — nothing is deleted.

---

## 0. Core Principles

- **Dynamic, not hard-coded** — `usePageAnimator` scans the rendered DOM, classifies every section by `data-section` role or semantic inference, and applies the correct animation recipe. No manual wiring per page or per project.
- **Project-agnostic** — zero references to any brand name, page slug, or component name in the animation layer. Everything is driven by roles and data attributes.
- **Non-destructive** — no changes to design tokens, colors, or layout. Transforms + opacity only.
- **RTL-aware** — all directional effects automatically flip when `document.documentElement.dir === 'rtl'`.
- **Accessible-first** — every hook checks `prefers-reduced-motion` and early-returns; Lenis + custom cursor are disabled on `pointer: coarse`.
- **Incremental adoption** — add `data-section="hero"` to any wrapper and the engine animates it; omit it and nothing breaks.

---

## 1. Stack

| Package | Role | Status |
|---|---|---|
| `gsap ^3.15.0` | Core engine — ScrollTrigger, timelines, Flip | ✅ installed |
| `@gsap/react` | `useGSAP` hook, safe React 19 / StrictMode cleanup | ✅ installed |
| `lenis ^1.x` | Inertial smooth scroll, RAF-synced to ScrollTrigger | ✅ installed |
| Native `<canvas>` | Ambient particle / star-field (no extra dep) | — |

**No Framer Motion** — GSAP is the single animation system.

Install if missing: `npm i @gsap/react lenis`

---

## 2. Architecture

### 2.1 `src/lib/animation/` — existing files (do not recreate)

| File | Status | Purpose |
|---|---|---|
| `gsap.ts` | ✅ exists | Central plugin registration: `ScrollTrigger`, `useGSAP`; global defaults (`power3.out`, 0.8 s); `ScrollTrigger.defaults({ invalidateOnRefresh: true })`. |
| `SmoothScroll.tsx` | ✅ exists | Lenis + RAF ticker synced to `ScrollTrigger.update`; skips touch/reduced-motion. |
| `useReveal.ts` | ✅ exists | Generic fade/slide/stagger via `useGSAP` + ScrollTrigger. Options: `y`, `x`, `opacity`, `stagger`, `delay`, `start`, `selector`. |
| `useSplitText.ts` | ✅ exists | CSS-based word/char split reveal — wraps units in `.split-unit > .split-inner` spans, animates `y: 100% → 0` with mask. |
| `useMagnetic.ts` | ✅ exists | Magnetic button hover via `gsap.quickTo`. Disabled on touch + reduced-motion. |
| `useTilt.ts` | ✅ exists | 3-D card tilt via `rotateX/Y`. Disabled on touch + reduced-motion. |
| `usePageAnimator.ts` | 🆕 **new** | **Dynamic engine** — scans DOM for `data-section` roles, infers roles from semantics, dispatches recipes. See §3. |

### 2.2 `src/components/effects/` — existing files (do not recreate)

| File | Status | Purpose |
|---|---|---|
| `Cursor.tsx` | ✅ exists | Custom blended cursor + scale on `[data-cursor="hover"]`, `<a>`, `<button>`. `MutationObserver` binds late-mounted targets. Desktop only. |
| `ParticleField.tsx` | ✅ exists | `<canvas>` ambient dot field with mouse-parallax repulsion; lazy-init via `IntersectionObserver`. Props: `color`, `density`, `speed`. |
| `MarqueeRow.tsx` | ✅ exists | Seamless GSAP linear loop; pauses on hover; `marquee-mask` fade edges. Props: `items`, `speed`, `direction`. |
| `Counter.tsx` | ✅ exists | Animated number counter on scroll-enter via ScrollTrigger. Props: `end`, `prefix`, `suffix`, `duration`. |
| `ScrollProgress.tsx` | ✅ exists | Fixed top progress bar scrubbed to page scroll. Uses `linear-gradient(90deg, var(--primary), var(--secondary))`. |
| `PageTransition.tsx` | ✅ exists | Wraps page content; `fromTo opacity/y` on `pathname` change. |
| `AnimatedBlob.tsx` | 🆕 **new** | Continuously drifting decorative blob (slow GSAP `yoyo` x/y + scale). Props: `color`, `size`, `speed`. Used in CTA / hero backgrounds. |
| `FloatingIcon.tsx` | 🆕 **new** | Gentle floating yoyo `y: -4` for icon wrappers. Props: `duration`, `y`. |

---

## 2.3 Global providers — `src/components/providers/Providers.tsx`

Mount once here so **every route** inherits smooth scroll, cursor, and progress bar automatically:

```tsx
<SmoothScroll>
  <Cursor />
  <ScrollProgress />
  {children}
</SmoothScroll>
```

## 2.4 Route layout — `app/[locale]/layout.tsx`

Wrap children with `<PageTransition>` for route-change fade:

```tsx
import { PageTransition } from '@/components/effects/PageTransition';
// ...
<AppShell ...>
  <PageTransition>{children}</PageTransition>
</AppShell>
```

## 2.5 `app/globals.css` additions

Append after existing rules:

```css
.mask-reveal { overflow: hidden; }
html.cursor-none { cursor: none; }
.cursor-none * { cursor: none !important; }
.marquee-mask {
  mask-image: linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%);
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%);
}
[dir="rtl"] .marquee-mask {
  mask-image: linear-gradient(270deg, transparent 0%, #000 8%, #000 92%, transparent 100%);
  -webkit-mask-image: linear-gradient(270deg, transparent 0%, #000 8%, #000 92%, transparent 100%);
}
@media (prefers-reduced-motion: reduce) {
  .split-inner { transform: none !important; }
}
```

---

## 3. Dynamic Page Analyzer — `usePageAnimator.ts`

This is the core of the global system. It scans the DOM on mount, classifies each section by role, and dispatches the matching animation recipe. **No per-page animation code is needed** — just drop a `data-section` attribute.

### 3.1 Section Detection (priority order)

1. `data-section="<role>"` — explicit, highest priority.
2. `data-animate="<recipe>"` — explicit recipe override.
3. Semantic HTML inference — `<header>`, `<blockquote>`, `<form>`, `<figure>`, etc.
4. Class/id heuristic scan — keyword match on `id` and first class name as fallback.

### 3.2 Section Roles → Animation Recipes

| Role (`data-section`) | Detected by | Recipe applied |
|---|---|---|
| `hero` | First `<section>` or explicit | `ParticleField` canvas; headline `useSplitText` words; eyebrow badge scale+fade; subcopy `useReveal` delay 0.4s; CTAs `useMagnetic`; hero image scrub `y + rotateX` |
| `logo-strip` / `trusted-by` | Flex row of `<img>` elements | Swap track into `MarqueeRow`; grayscale → color on hover |
| `cards` / `grid` | `ul/ol` or `div.grid` with ≥2 card children | `useReveal` stagger fade-up; `useTilt` on each card |
| `features` / `why-us` | Icon + title + body blocks | Stagger entrance; icons into `FloatingIcon` yoyo; on-view glow |
| `work` / `portfolio` | `<figure>` or image+text alternating rows | Pinned scroll: image `scale 0.9→1` + parallax y; text `useReveal`; CTA `useMagnetic` |
| `stats` / `numbers` | Numeric text nodes + label siblings | `Counter` replaces static numbers; stagger fade-in |
| `testimonials` | `<blockquote>` or quote-icon | Fade + `rotateX` flip-in; author block `useReveal` delay |
| `cta` / `final-cta` | Last prominent section before footer | `AnimatedBlob` background; headline `useSplitText`; buttons `useMagnetic`; card scroll parallax |
| `contact-form` | Contains `<form>` | Focus glow via CSS; label float; submit button `useMagnetic` |
| `heading` | `h1`–`h3` inside any `<section>` | Auto-apply `useSplitText` on scroll enter |
| `process` / `steps` | Numbered or ordered list of steps | Sequential `useReveal` with incremental `delay` per step |
| `pricing` | Cards with a price/currency element | `useReveal` stagger; hovered card lifts `scale 1.02` via GSAP |
| `faq` | `<details>` or accordion pattern | Accordion open/close via `gsap.to({ height })` tween |
| `generic` | Any unrecognized section | `useReveal` fade-up, stagger direct children |

### 3.3 `usePageAnimator` API

```ts
// src/lib/animation/usePageAnimator.ts
'use client';

export function usePageAnimator(options?: PageAnimatorOptions): void;

interface PageAnimatorOptions {
  /** Root element to scan. Defaults to document.body. */
  root?: HTMLElement | null;
  /** Disable specific recipes by role name. */
  disable?: SectionRole[];
  /** Override or extend recipes per role. */
  recipes?: Partial<Record<SectionRole, AnimationRecipe>>;
  /** ScrollTrigger start offset. Default: 'top 85%'. */
  start?: string;
}

type SectionRole =
  | 'hero' | 'logo-strip' | 'trusted-by' | 'cards' | 'grid'
  | 'features' | 'why-us' | 'work' | 'portfolio' | 'stats'
  | 'numbers' | 'testimonials' | 'cta' | 'final-cta' | 'contact-form'
  | 'heading' | 'process' | 'steps' | 'pricing' | 'faq' | 'generic';

interface AnimationRecipe {
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  staggerSelector?: string;
  stagger?: number;
  effects?: ('splitText' | 'tilt' | 'magnetic' | 'counter' | 'marquee' | 'particle' | 'blob' | 'float')[];
  scrollTrigger?: ScrollTrigger.Vars;
}
```

### 3.4 Implementation Rules

- Runs inside `useGSAP({ scope: rootRef })` — all tweens and ScrollTriggers auto-cleaned on unmount/HMR.
- Read-only DOM inspection — never mutates class names or structure (GSAP inline styles are reset on cleanup).
- For `hero`: injects `<ParticleField>` into the section's first child unless `data-particle="false"`.
- For `logo-strip`: measures original widths, clones the node list, initialises `MarqueeRow` logic in-place.
- For `stats`: replaces detected numeric text nodes via `ReactDOM.createRoot` with `<Counter>`.
- RTL: all `x` directions and `MarqueeRow` direction auto-flip when `dir="rtl"` is detected on `<html>`.
- `prefers-reduced-motion`: the engine skips all GSAP calls entirely; elements render at natural state.

---

## 4. Per-Route Adoption Pattern

### 4.1 Zero-JS opt-in — data attributes only

Add `data-section="<role>"` to any wrapper. `usePageAnimator` (mounted globally in Providers) handles the rest:

```tsx
{/* Any server or client component — no animation import needed */}
<section data-section="hero">
  <h1>Your Headline</h1>
  <p>Subtext</p>
  <button>Primary CTA</button>
</section>

<section data-section="cards">
  <div>Card 1</div>
  <div>Card 2</div>
  <div>Card 3</div>
</section>

<section data-section="stats">
  <span>120</span> Projects
  <span>98</span>% Retention
</section>

<section data-section="cta">
  <h2>Ready to start?</h2>
  <button>Get in touch</button>
</section>
```

### 4.2 Manual hook usage — for precise control

Import individual hooks when auto-detection isn't granular enough:

```tsx
import { useReveal }    from '@/lib/animation/useReveal';
import { useSplitText } from '@/lib/animation/useSplitText';
import { useMagnetic }  from '@/lib/animation/useMagnetic';
import { useTilt }      from '@/lib/animation/useTilt';

// In any client component:
const headingRef = useSplitText({ type: 'words' });
const cardRef    = useTilt(8);
const btnRef     = useMagnetic(0.4);
const sectionRef = useReveal({ stagger: 0.12, selector: '.card' });
```

### 4.3 Effect components — drop-in anywhere

```tsx
import { ParticleField } from '@/components/effects/ParticleField';
import { MarqueeRow }    from '@/components/effects/MarqueeRow';
import { Counter }       from '@/components/effects/Counter';
import { AnimatedBlob }  from '@/components/effects/AnimatedBlob';
import { FloatingIcon }  from '@/components/effects/FloatingIcon';

{/* Inside any relative-positioned hero container */}
<ParticleField color="270" density={12000} speed={0.3} />

{/* Logo / brand strip */}
<MarqueeRow items={logoNodes} speed={40} direction="ltr" />

{/* Animated stat */}
<Counter end={120} prefix="+" suffix=" Projects" />

{/* Background decorative blob */}
<AnimatedBlob color="var(--primary)" size={500} speed={8} />

{/* Icon with float */}
<FloatingIcon duration={3}><YourIcon /></FloatingIcon>
```

---

## 5. RTL Support

| Effect | RTL behaviour |
|---|---|
| `useSplitText` reveal | `x` direction negated |
| `MarqueeRow` | `direction` auto-set to `'rtl'` when `dir="rtl"` |
| `useReveal` x-slides | `x` value negated |
| `ParticleField` mouse parallax | x-axis inversion applied |
| `AnimatedBlob` drift | x-travel inverted |
| `ScrollProgress` | `origin-left` → `origin-right` |
| `useMagnetic` / `useTilt` | Pointer-relative math — no change needed |

Detect via: `document.documentElement.getAttribute('dir') === 'rtl'`

---

## 6. Accessibility & Performance

- **`prefers-reduced-motion`** — every hook, every recipe, and the page analyzer early-return with zero GSAP calls.
- **Touch / coarse pointer** — `Cursor`, `SmoothScroll` (Lenis), `useMagnetic`, `useTilt` all disabled.
- **`will-change`** — set only during active tweens (`force3D: true`); cleared on complete or cleanup.
- **ScrollTrigger** — `invalidateOnRefresh: true`, `markers: false` always (already in `gsap.ts`).
- **Canvas** — `ParticleField` pauses RAF when off-screen (already implemented via `IntersectionObserver`).
- **No layout thrashing** — only `transform` and `opacity` animated; never `top/left/width/height`.
- **`useGSAP` scope** — all contexts scoped to container ref; auto-cleaned on React unmount.
- **Lighthouse target** — Perf ≥ 85 desktop.

---

## 7. New Effect Components to Implement

### `AnimatedBlob.tsx`

```tsx
'use client';
// Props: color (CSS var or hex), size (px), speed (seconds per cycle)
// Uses gsap.to(ref, { x, y, scale, repeat: -1, yoyo: true, duration: speed, ease: 'sine.inOut' })
// Renders: <div className="absolute rounded-full blur-3xl pointer-events-none" style={{ background: color, width: size, height: size }} />
// Respects prefers-reduced-motion (static if reduced).
```

### `FloatingIcon.tsx`

```tsx
'use client';
// Props: children (ReactNode), duration (default 3s), y (default -4px)
// Uses gsap.to(ref, { y, repeat: -1, yoyo: true, duration, ease: 'sine.inOut' })
// Respects prefers-reduced-motion (renders children statically if reduced).
```

---

## 8. Pending File Edits (summary)

| File | Change | Priority |
|---|---|---|
| `src/lib/animation/usePageAnimator.ts` | **Create** — dynamic engine (§3) | High |
| `src/components/effects/AnimatedBlob.tsx` | **Create** — drifting blob (§7) | High |
| `src/components/effects/FloatingIcon.tsx` | **Create** — floating icon wrapper (§7) | High |
| `src/components/providers/Providers.tsx` | **Edit** — mount `SmoothScroll`, `Cursor`, `ScrollProgress`, call `usePageAnimator` | High |
| `app/[locale]/layout.tsx` | **Edit** — wrap children with `PageTransition` | High |
| `app/globals.css` | **Edit** — add `.mask-reveal`, `.cursor-none`, `.marquee-mask`, reduced-motion rule | High |
| Any `features/*/components/*.tsx` | **Edit** — add `data-section="<role>"` to section wrappers | Medium (incremental) |

> All other animation utilities and effect components in `src/lib/animation/` and `src/components/effects/` are **already implemented** and require no changes unless extending a recipe.

---

## 9. Acceptance Checklist

- [ ] Any page with `data-section="hero"` gets: particle field, split headline, magnetic CTAs, smooth scroll.
- [ ] Any section with `data-section="cards"` gets: staggered fade-up + 3-D tilt on hover.
- [ ] Any section with `data-section="logo-strip"` gets: seamless marquee, grayscale → color on hover.
- [ ] Any section with `data-section="stats"` gets: animated counters on scroll-enter.
- [ ] Any section with `data-section="cta"` gets: drifting blobs, split headline, magnetic buttons.
- [ ] Any section with `data-section="faq"` gets: GSAP-tweened accordion open/close.
- [ ] Any section with `data-section="process"` gets: sequential stagger with incremental delay per step.
- [ ] Sections without `data-section` animate with the `generic` recipe (fade-up stagger) — no breakage.
- [ ] Custom cursor follows mouse on desktop; absent on touch.
- [ ] Route change triggers `PageTransition` fade/translate.
- [ ] `prefers-reduced-motion: reduce` disables **all** custom motion site-wide.
- [ ] All directional effects flip correctly with `dir="rtl"`.
- [ ] No layout shift; Lighthouse Perf ≥ 85 on desktop.
- [ ] `npx tsc --noEmit` passes with zero errors.
- [ ] `usePageAnimator` cleans up all ScrollTriggers on unmount (no leaks during SPA navigation).
- [ ] Dashboard shell (`Sidebar`, `TopBar`, `AppShell`) is visually unchanged.
