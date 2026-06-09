# Velora Tech Migration Plan

Migrate `porfileCompany` from its current teal/blue Tailwind theme to the **Velora Tech dark-futuristic** design system, ship Header/Footer + 5 marketing pages from `stitch_velora_tech_digital_experience/`, and keep the existing dashboard (`Sidebar` + `TopBar`) intact — committing after every file change.

---

## 0. Operating Rules
- **Stack**: Next.js 16.2.6 (App Router, **breaking changes** — read `node_modules/next/dist/docs/` before any router/middleware/metadata API), React 19.2, Tailwind v4 (CSS-first `@theme inline`), next-intl 4.x (en/ar, RTL), next-auth 4, @tanstack/react-query 5, antd 6, RHF 7 + zod 4, gsap, vitest.
- **Decisions confirmed by user**:
  - Light mode = **Dark + derived light** (Velora dark canonical, light is inverse using on-* tokens).
  - Images = **Download locally** to `public/marketing/<page>/...`.
  - Icons = **Add `lucide-react`** (replaces all `material-symbols-outlined` spans).
  - Commits = **Per file edit** (one commit per file changed/created).
- **Commit rule**: after every successful file write, run:
  ```
  git add <file>
  git commit -m "<scope>: <short imperative>"
  ```
  Conventional Commit prefixes: `feat`, `fix`, `style`, `refactor`, `chore`, `test`, `docs`, `i18n`. Stop and ask the user before any `git push`, branch creation, or destructive git operation.
- **No drive-by edits** to `src/lib/api`, `src/lib/auth`, `src/components/forms`, `src/components/ui` unless a token rename forces it.
- **No new heavy deps** beyond `lucide-react`.
- All colors via CSS vars / Tailwind tokens — hex literals only inside `app/globals.css` and `src/lib/theme/tokens.ts`.
- Server components by default; `'use client'` only where unavoidable (forms, locale switcher, mouse-move, theme toggle, mobile drawer).
- If anything ambiguous arises mid-implementation, **stop and ask** before guessing.

---

## 1. Discovery (read-only, before any edit)
| File | Looking for |
|---|---|
| `node_modules/next/dist/docs/` (index + `app-router`, `metadata`, `fonts`, `images`, `middleware`, `i18n`) | Next 16 API surface, deprecation notices |
| `next.config.ts`, `proxy.ts` | Existing config, image patterns |
| `src/components/providers/Providers.tsx` | next-intl + react-query + theme wiring |
| `src/lib/theme/use-theme.ts` + siblings | How `tokens` is consumed (consumers may need new keys) |
| `src/lib/i18n/*` | next-intl config, message loader |
| `src/lib/navigation/*` | Existing routing helpers (extend, don't duplicate) |
| `src/components/layout/Sidebar.tsx`, `TopBar.tsx` | Confirm hard token usage that must be remapped |
| `src/components/ui/Button.tsx`, `Input.tsx`, `Card.tsx` | Token names referenced (rename impact) |
| `src/components/forms/{FormContainer,RHFInput}.tsx` | Footer newsletter integration shape |
| `src/locales/{en,ar}/*.json` | Existing namespaces, naming style |
| `tsconfig.json` paths | Confirm `@/components`, `@/lib` aliases |
| All 8 `stitch_*/code.html` | Section anatomy, tokens, copy |
| `velora_tech_digital_identity/DESIGN.md` | Canonical color/typography/spacing |

Output of discovery = a short delta report appended to this plan, then proceed.

---

## 2. Token Migration

### 2.1 `app/globals.css`
- Keep `@import "tailwindcss";`.
- Replace `:root` block: drop teal vars, add full Velora palette (background/surface*, on-*, primary/primary-container, secondary/secondary-container, tertiary*, error*, outline*, inverse-*, *-fixed, *-fixed-dim, surface-tint).
- Add accent gradient var: `--gradient-accent: linear-gradient(135deg, #a078ff 0%, #ae05c6 100%);`
- Add font vars: `--font-display`, `--font-body` (wired to next/font in step 2.4).
- Replace `@theme inline {}` to expose every Velora token as Tailwind utility (`--color-surface`, `--color-on-surface`, …, `--color-primary-container`, `--color-on-primary`, …) plus `--font-sans: var(--font-body)`, `--font-display`, `--spacing-section`, `--radius-xl`, etc.
- Set dark as default by adding `:root { color-scheme: dark; }` and moving the existing `@media (prefers-color-scheme: dark)` block into a `.theme-light` override / explicit token swap (we keep light derived).
- Add reusable utilities (kept as plain CSS in `globals.css`): `.bg-grid-pattern`, `.glass-card`, `.hero-glow`, `.ambient-glow`, `.btn-gradient`, `.btn-outline` — copied/adapted from `home_velora_tech_enhanced_desktop/code.html` lines 109–151.
- **Acceptance**: `bg-surface`, `text-on-surface`, `bg-primary-container`, `text-on-primary`, `border-outline-variant` Tailwind classes resolve in the browser DevTools to the Velora hex values.

### 2.2 `src/lib/theme/tokens.ts`
- Rewrite `themeTokens.dark` with the full Velora palette using camelCase keys:
  `surface, surfaceDim, surfaceBright, surfaceContainerLowest, surfaceContainerLow, surfaceContainer, surfaceContainerHigh, surfaceContainerHighest, surfaceVariant, surfaceTint, onSurface, onSurfaceVariant, inverseSurface, inverseOnSurface, outline, outlineVariant, primary, onPrimary, primaryContainer, onPrimaryContainer, inversePrimary, secondary, onSecondary, secondaryContainer, onSecondaryContainer, tertiary, onTertiary, tertiaryContainer, onTertiaryContainer, error, onError, errorContainer, onErrorContainer, primaryFixed, primaryFixedDim, onPrimaryFixed, onPrimaryFixedVariant, secondaryFixed, secondaryFixedDim, onSecondaryFixed, onSecondaryFixedVariant, tertiaryFixed, tertiaryFixedDim, onTertiaryFixed, onTertiaryFixedVariant, background, onBackground` plus legacy aliases used today (`primaryHover`, `primarySoft`, `text`, `textSecondary`, `textMuted`, `border`, `borderStrong`, `success`, `warning`, `info`, `focusRing`) mapped to closest Velora equivalents to avoid breaking `Sidebar`/`TopBar`/`ui/*`.
- `themeTokens.light` = derived inverse: swap `surface*` ↔ `onSurface*`, use `inversePrimary` as primary, `inverseSurface` as background. Validated visually but not the canonical experience.
- Extend `spacing`: add `base: '4px'`, `section: '8rem'`, `gutter: '24px'`, `containerMax: '1280px'`. Keep existing rem keys.
- Extend `borderRadius`: keep existing, add `DEFAULT: '0.25rem'`, `xl: '1.5rem'`.
- Replace `neumorphicShadows` with `effects = { glass: { card, modal }, glow: { primary, secondary, soft } }`. Keep the old `neumorphicShadows` export aliased to the new glass set so existing imports compile.
- Keep `ThemeMode` and `ThemeTokens` exports.
- **Acceptance**: `npx tsc --noEmit` green; consumers (`use-theme.ts`, `AppShell`, `Sidebar`, `TopBar`, `ui/Button`) still typecheck.

### 2.3 `tailwind.config.js`
- Tailwind v4 reads `@theme` from CSS, but `tailwind.config.js` is still consumed for legacy class names and `darkMode: 'class'`. Reduce it to:
  - `content`: keep `app/**`, `src/**`, add `features/**/*.{ts,tsx}`.
  - `darkMode: 'class'`.
  - `theme.extend.colors`: full Velora map mirrored from `home_velora_tech_enhanced_desktop/code.html:14-63` (kebab-case keys: `surface`, `surface-dim`, `surface-bright`, `surface-container`, `surface-container-low/lowest/high/highest`, `surface-variant`, `surface-tint`, `on-surface`, `on-surface-variant`, `inverse-surface`, `inverse-on-surface`, `outline`, `outline-variant`, `primary`, `on-primary`, `primary-container`, `on-primary-container`, `inverse-primary`, `secondary`, `on-secondary`, `secondary-container`, `on-secondary-container`, `tertiary`, `on-tertiary`, `tertiary-container`, `on-tertiary-container`, `error`, `on-error`, `error-container`, `on-error-container`, `*-fixed`, `*-fixed-dim`, `on-*-fixed`, `on-*-fixed-variant`, `background`, `on-background`). Keep semantic aliases (`primary.DEFAULT/.hover/.soft`, `surface.DEFAULT/.muted/.hover`, `sidebar.*`) pointing at CSS vars to keep `Sidebar`/`TopBar` rendering.
  - `theme.extend.spacing`: `base: '4px', xs, sm, md, lg, xl, section: '8rem', gutter: '24px', 'container-max': '1280px'`.
  - `theme.extend.borderRadius`: `DEFAULT: '0.25rem', sm: '.25rem', lg: '.5rem', xl: '.75rem', '2xl': '1rem', '3xl': '1.5rem', full: '9999px'`.
  - `theme.extend.fontFamily`: `'display-lg', 'headline-xl', 'headline-md'` → `['var(--font-display)', 'Space Grotesk', 'sans-serif']`; `'body-lg', 'body-md', 'label-sm', sans` → `['var(--font-body)', 'Inter', 'system-ui', 'sans-serif']`; `mono` kept.
  - `theme.extend.fontSize`: tuples for `display-lg [72px,{lh:1.1, ls:-0.05em, fw:700}]`, `display-lg-mobile [40px,{1.2,-0.03em,700}]`, `headline-xl [48px,{1.2,-0.03em,600}]`, `headline-md [32px,{1.3,-0.02em,600}]`, `body-lg [18px,{1.8,400}]`, `body-md [16px,{1.7,400}]`, `label-sm [14px,{1.2,0.05em,500}]`.
  - `theme.extend.boxShadow`: keep `light/dark`, add `glass`, `glow-primary`, `glow-secondary`.
  - `plugins: []`.
- **Acceptance**: `font-display-lg`, `text-display-lg`, `bg-surface-container-highest`, `border-outline-variant`, `p-section`, `max-w-container-max` all resolve.

### 2.4 Fonts in `app/layout.tsx`
- Replace `Geist` + `Geist_Mono` with:
  - `Inter` → `--font-body`, weights 300/400/500/600.
  - `Space_Grotesk` → `--font-display`, weights 400/500/600/700.
- Keep mono `Geist_Mono` only if used by code blocks; otherwise remove.
- Apply `<body className={\`\${spaceGrotesk.variable} \${inter.variable} font-sans antialiased min-h-screen bg-background text-on-background\`}>`.
- Verify `app/globals.css @theme inline` references match the new variable names.
- **Acceptance**: page renders Inter for body, Space Grotesk for `font-display-lg` headlines, no FOUT in production build.

---

## 3. Layout Refactor

### 3.1 `src/lib/navigation/routes.ts` (new)
- Export `MARKETING_ROUTES = ['/', '/about', '/services', '/portfolio', '/contact', '/case-study', '/pricing', '/landing'] as const;`
- Export `AUTH_ROUTES = ['/login', '/register', '/forget-password', '/reset-password'] as const;`
- Helpers: `isMarketingRoute(pathname, locale)`, `isAuthRoute(pathname, locale)`, `getShellVariant(pathname, locale): 'marketing' | 'auth' | 'app'`.
- **Acceptance**: unit-tested, replaces brittle `endsWith` in `app/[locale]/layout.tsx`.

### 3.2 `src/components/layout/Header.tsx` (new, `'use client'`)
- Source: enhanced home `<header>` (lines 160–175) + footer/nav copy.
- Fixed top, `bg-surface/70 backdrop-blur-2xl border-b border-outline-variant/10 shadow-sm`, height 64px, `max-w-container-max mx-auto px-md`.
- Logo: text "Velora Tech" (`font-display-lg font-bold text-on-surface tracking-tighter`).
- Nav: `Home, About, Services, Portfolio, Case Study, Pricing` via `next-intl` `Link`s. Active = `text-primary font-bold`, inactive = `text-on-surface-variant hover:text-primary`.
- Right: Contact CTA (`bg-primary-container text-on-primary-container px-md py-xs rounded-xl hover:scale-105 hover:shadow-glow-primary`), `LocaleSwitcher` (en ↔ ar, RTL-aware), `ThemeToggle` (optional, light/dark).
- Mobile: `lucide-react` `Menu` icon → glassmorphic `Drawer` (right on LTR, left on RTL) listing the same nav + CTA.
- All strings via `useTranslations('layout.header')`.
- **Acceptance**: keyboard accessible, `aria-current="page"` on active link, drawer trap focus, RTL flips drawer side.

### 3.3 `src/components/layout/Footer.tsx` (new, `'use client'` only for newsletter)
- Source: enhanced home `<footer>` (lines 397–444).
- 4-column grid (`md:grid-cols-4 gap-xl`): Brand+social, Ecosystem, Resources, Newsletter.
- Newsletter: `FormContainer` + `RHFInput` (email, zod) + send button (`bg-primary text-on-primary rounded-r-xl`, `lucide-react` `Send` icon). On submit → console.log + toast (no backend yet — TODO comment).
- Bottom row: copyright + Privacy / Terms links.
- All strings via `useTranslations('layout.footer')`.
- **Acceptance**: zod validation surfaces inline errors, RTL renders mirrored, social icons keyboard accessible.

### 3.4 `src/components/layout/AppShell.tsx` (extend)
- New `variant?: 'marketing' | 'auth' | 'app'` (default `'app'` for backward compat).
- `marketing` → `<div class="relative min-h-screen bg-background text-on-background"><div class="fixed inset-0 bg-grid-pattern pointer-events-none z-0"/><Header/><main class="relative z-10">{children}</main><Footer/></div>`.
- `auth` → centered single-column, no Header/Sidebar, no Footer (just brand mark).
- `app` → existing Sidebar + TopBar layout untouched.
- Remove inline `style={{ backgroundColor: tokens.background }}`; rely on Tailwind `bg-background`.
- **Acceptance**: existing dashboard renders byte-identical (visually) to before; marketing routes show new shell.

### 3.5 `app/[locale]/layout.tsx`
- Replace `endsWith` logic with `getShellVariant(pathname, locale)` from 3.1.
- Pass `variant` to `AppShell`. Drop `showSidebar`/`showTopBar` boolean props in favor of variant; keep them as deprecated optional escape hatches.
- Keep `'use client'`, `useParams`, `usePathname`.
- Remove `console.log` lines.
- **Acceptance**: `/en` → marketing, `/en/login` → auth, `/en/dashboard/...` → app.

---

## 4. Page Migration

Each section in each page becomes its own server component under `features/marketing/<page>/components/`. Pages are server components composing those sections + page-level metadata.

### 4.1 Home → `app/[locale]/page.tsx`
Source: `home_velora_tech_enhanced_desktop/code.html`.
Replace current placeholder. Sections to extract:
- `Hero.tsx` — animated headline, gradient highlight, dual CTA, dashboard mockup with rotate-x hover. Mouse-move radial-glow effect → `useEffect` hook (`'use client'`). Image → `public/marketing/home/hero-dashboard.webp`.
- `TrustedBy.tsx` — logo strip.
- `ServiceGrid.tsx` — 3 glass cards (UI/UX, Development, Strategy) with `lucide-react` icons (`Sparkles`, `Terminal`, `Lightbulb`).
- `FeaturedWork.tsx` — 2 alternating project cards. Images → `public/marketing/home/work-{quantum,neopharma}.webp`.
- `WhyVelora.tsx` — 4 icon stats (`Building2`, `Zap`, `Shield`, `Users`).
- `Testimonial.tsx` — quote block with avatar.
- `FinalCTA.tsx` — gradient CTA panel with dual button.
- `useScrollReveal.ts` (hook) — IntersectionObserver replacement for inline script.
Page metadata via `export const metadata` (Next 16 conventions — verify in discovery).

### 4.2 About → `app/[locale]/about/page.tsx`
Source: `about_velora_tech_desktop/code.html`. Extract sections (`Hero`, `Mission`, `Values`, `Team`, `Stats`, `CTA`) into `features/marketing/about/components/`.

### 4.3 Services → `app/[locale]/services/page.tsx`
Source: `services_velora_tech_enhanced_desktop/code.html` (preferred). Sections (`Hero`, `ServicePillars`, `Process`, `Stack`, `Pricing`, `FAQ`, `CTA`) into `features/marketing/services/components/`.

### 4.4 Portfolio → `app/[locale]/portfolio/page.tsx`
Source: `portfolio_velora_tech_desktop/code.html`. Sections (`Hero`, `FilterBar`, `ProjectGrid`, `CaseStudyHighlight`, `CTA`).

### 4.5 Contact → `app/[locale]/contact/page.tsx`
Source: `contact_velora_tech_desktop/code.html`. Sections (`Hero`, `ContactForm`, `OfficeInfo`, `Map`, `FAQ`).
- `ContactForm.tsx` uses `FormContainer` + `RHFInput` + `RHFTextArea` + `RHFSelect` (project type) — zod schema in `features/marketing/contact/hooks/useContactForm.ts`. POST stub to `/api/contact` (TODO server route — out of scope here, leave a typed service stub).

### 4.6 Feature folder skeleton (per page)
```
features/marketing/<page>/
  components/<Section>.tsx
  hooks/use<Page>.ts (only if interactive)
  locales/{en,ar}.json (or merged into src/locales)
  __tests__/<Section>.test.tsx
```
Follow `docs/FEATURE_FOLDER_STRUCTURE.md`.

### 4.7 Cross-cutting page rules
- No `dangerouslySetInnerHTML`.
- All `<img>` → `next/image` with explicit `width`/`height` and `alt` (translated).
- All `material-symbols-outlined` → `lucide-react` icons (map table to be added in commit message of first page).
- Inline gradients/glows kept in CSS classes from §2.1, not inline `style`.
- Mouse-move + IntersectionObserver → React hooks; sections that need them become `'use client'`, others stay server.
- Use `gsap` only if a static CSS transition is insufficient.

---

## 5. i18n Keys

Files to create/update:
- `src/locales/en/common.json` & `src/locales/ar/common.json` → `layout.header.*`, `layout.footer.*`, `common.*`.
- `src/locales/en/marketing.json` & `src/locales/ar/marketing.json` → `home.*`, `about.*`, `services.*`, `portfolio.*`, `contact.*`.

Namespaces:
- `layout.header`: `nav.home, nav.about, nav.services, nav.portfolio, nav.caseStudy, nav.pricing, cta.contact, mobile.openMenu, mobile.closeMenu, locale.label, theme.toggle`.
- `layout.footer`: `tagline, sections.ecosystem, sections.resources, sections.newsletter, links.{home,about,services,portfolio,caseStudy,pricing,contact,blog}, newsletter.placeholder, newsletter.submit, newsletter.success, newsletter.error, copyright, legal.privacy, legal.terms, social.{website,share,mail}`.
- `marketing.home`: `meta.{title,description}, hero.{badge,title.lead,title.highlight,subtitle,cta.start,cta.view}, trustedBy.{title,logos.*}, services.{title,subtitle,seeAll, cards.{ux,dev,strategy}.{title,description,bullets.*}}, work.{title, projects.{quantum,neopharma}.{eyebrow,title,description,cta}}, why.{title,subtitle, items.{architecture,speed,security,empathy}.{title,description}}, testimonial.{quote,author.name,author.role}, finalCta.{title,subtitle,primary,secondary}`.
- `marketing.about`: `meta.*, hero.*, mission.*, values.items.*, team.members.*, stats.*, cta.*`.
- `marketing.services`: `meta.*, hero.*, pillars.items.*, process.steps.*, stack.*, pricing.tiers.*, faq.items.*, cta.*`.
- `marketing.portfolio`: `meta.*, hero.*, filters.*, projects.items.*, highlight.*, cta.*`.
- `marketing.contact`: `meta.*, hero.*, form.{name,email,company,budget,projectType,message,submit,success,error}, office.{address,hours,phone,email}, map.label, faq.items.*`.

Arabic translations authored by hand (no machine MT) with proper RTL grammar; numbers stay Western Arabic.

`src/lib/i18n` config updated to load both `common` and `marketing` namespaces. Verify `<html dir>` flips on `/ar` (already in `app/layout.tsx`).

**Acceptance**: every visible string passes `grep -R "[A-Z][a-z]\+ [a-z]" features/marketing` only inside `.json` files; no English literal in `.tsx`.

---

## 6. Assets

### 6.1 Images (download locally)
For each stitch page, download the `lh3.googleusercontent.com/aida-public/...` URLs from its `code.html` and save to `public/marketing/<page>/<descriptive-name>.webp` (convert with `sharp` if installed; otherwise keep original `.jpg`/`.png`). Update `next/image` `src` to local paths. No remote pattern needed in `next.config.ts`.

Naming map (initial — extended during execution):
- `public/marketing/home/hero-dashboard.webp`
- `public/marketing/home/work-quantum.webp`
- `public/marketing/home/work-neopharma.webp`
- `public/marketing/home/testimonial-marcus.webp`
- `public/marketing/about/...` (per about page)
- `public/marketing/services/...`
- `public/marketing/portfolio/...`
- `public/marketing/contact/...`

### 6.2 Icons
- Add `lucide-react` to `dependencies` (one commit: `chore(deps): add lucide-react`).
- Mapping table (subset):
  - `token` → `Sparkles`
  - `terminal` → `Terminal`
  - `lightbulb` → `Lightbulb`
  - `architecture` → `Building2`
  - `bolt` → `Zap`
  - `security` → `Shield`
  - `diversity_1` → `Users`
  - `arrow_forward` / `east` → `ArrowRight`
  - `format_quote` → `Quote`
  - `language` → `Globe`
  - `share` → `Share2`
  - `mail` → `Mail`
  - `send` → `Send`

### 6.3 Fonts
Loaded via `next/font/google` (no extra files in `public/`).

---

## 7. Validation

Run after each phase and before final hand-off:
- `npm run lint` (eslint flat config).
- `npx tsc --noEmit`.
- `npm run build` (Next 16 production build — must pass).
- Manual smoke (dev server):
  - `/en`, `/ar` (RTL), `/en/about`, `/en/services`, `/en/portfolio`, `/en/contact`.
  - One auth route (`/en/login`) → auth shell.
  - One dashboard route (existing) → app shell, Sidebar/TopBar identical to baseline.
- Tests (vitest + RTL):
  - `Header.test.tsx` — renders nav, active state, locale switch, mobile drawer toggle.
  - `Footer.test.tsx` — renders columns, newsletter form validation.
  - `Hero.test.tsx` (home) — renders headline, CTAs, image alt.
  - `getShellVariant.test.ts` — route classification for marketing/auth/app + locale prefix.
- Snapshot only on the three layout components above (low churn).

---

## 8. Risks & Open Questions

1. **Tailwind v4 token source** — if the project relies purely on CSS `@theme inline`, `tailwind.config.js` colors may be ignored by v4 JIT. Discovery step must confirm; if so, we collapse `tailwind.config.js` to `content` + `darkMode` only and put everything in `globals.css`. Will report findings before editing.
2. **Next.js 16 metadata API** — must verify `export const metadata` vs `generateMetadata` behavior under App Router 16 + i18n. Will quote `node_modules/next/dist/docs/` in the discovery report before writing page metadata.
3. **`next-intl` Link** — confirm whether v4 still exports `Link` from `next-intl/link` or moved to `@/lib/i18n/navigation`. Discovery will check `src/lib/i18n/`.
4. **`Sidebar`/`TopBar` token usage** — they currently consume `tokens.background`, `tokens.primary`, etc. After 2.2 they keep working via aliases, but if any reference uses removed keys (`primarySoft` shape) we may need a tiny shim. Will surface in discovery.
5. **Image licensing** — the `lh3.googleusercontent.com/aida-public/...` URLs are AI-generated stitch placeholders. Confirm with user whether final production assets will replace them or whether these are acceptable to ship.
6. **Backend for newsletter / contact form** — no API exists. Plan ships client-side validation + `service.ts` stub returning `Promise<void>` and a TODO. Confirm whether to scaffold an API route now or defer.
7. **Light theme fidelity** — derived light may look washed out with neon accents. Acceptable to ship as v1 and iterate, or block on design review?
8. **`/landing` route** — referenced in current `app/[locale]/layout.tsx` but no page exists. Should we create a placeholder or remove the route from the marketing list?

---

## 9. Execution Order (one commit per file)

1. `chore(deps): add lucide-react` (`package.json`, `package-lock.json`).
2. `style(theme): rewrite globals.css with velora tokens` (`app/globals.css`).
3. `style(theme): rewrite tokens.ts with velora palette` (`src/lib/theme/tokens.ts`).
4. `style(theme): align tailwind.config.js with velora tokens` (`tailwind.config.js`).
5. `feat(fonts): switch to inter + space grotesk` (`app/layout.tsx`).
6. `feat(nav): add route classification helper` (`src/lib/navigation/routes.ts`).
7. `test(nav): cover getShellVariant` (`__tests__/...`).
8. `feat(layout): add Header component` (`src/components/layout/Header.tsx`).
9. `i18n(layout): add header keys en` (`src/locales/en/common.json`).
10. `i18n(layout): add header keys ar` (`src/locales/ar/common.json`).
11. `feat(layout): add Footer component` (`src/components/layout/Footer.tsx`).
12. `i18n(layout): add footer keys en/ar` (two commits).
13. `refactor(layout): AppShell variants` (`src/components/layout/AppShell.tsx`).
14. `refactor(layout): wire AppShell variants in [locale] layout` (`app/[locale]/layout.tsx`).
15. `test(layout): Header + Footer snapshots`.
16. Home page: one commit per section component, then `app/[locale]/page.tsx`, then home i18n, then test, then assets.
17. Repeat 16 for About, Services, Portfolio, Contact.
18. `chore: run lint + typecheck + build, fix fallout`.
19. Final summary commit `docs: velora migration notes` if any docs added.

Stop and report to user after step 5 (token foundation), step 14 (layout shell), and after each page is complete, before moving on.
