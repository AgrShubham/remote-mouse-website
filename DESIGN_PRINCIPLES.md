# Design Principles & UI Specification

This document defines the visual, structural, and UX principles used in this repository. Any AI agent or contributor modifying or extending this website—or building companion pages—must follow these rules strictly.

---

## 1. Core Philosophy: Editorial Restraint & Anti-AI-Slop

The goal is a **calm, human-crafted, editorial product website**—not a generic "AI-generated" landing page.

### Never Do (Anti-Patterns)
- **No gradient-text clichés:** Never apply rainbow, neon, or teal-to-purple gradients to headlines (`h1`, `h2`) or primary buttons. Headlines use solid high-contrast ink (`#111111` in light mode, `#f8fafc` in dark mode).
- **No decorative glassmorphism clutter:** Do not stack glowing translucent cards over dark purple/cyan mesh blobs.
- **No fake content or filler:** Never invent testimonials, user counts, star ratings, fake benchmarks, or buzzword-heavy marketing copy.
- **No over-engineered widgets:** Do not build bloated interactive simulators, terminal walls, or multi-step wizards on the landing page when a real product video and clear download buttons serve the user better.
- **No section sprawl:** Keep the page short, focused, and scannable. Every section must earn its vertical space.

### Always Do
- **Lead with clarity:** Within the first viewport, a visitor must immediately understand *what the product does*, *see it in action* (via real video/screenshots), and *know how to get it*.
- **Respect the user's time:** Consolidate related information (e.g., all product features inside one clean tabbed panel rather than 8 separate scrolling sections).
- **Use real assets:** Show actual app screenshots and real product demo recordings, not abstract illustrations.

---

## 2. Color & Surface System

The site uses an **editorial light-first** palette (`#ffffff`) paired with **deliberate obsidian focal containers** (`#07080c`) for media and video, plus a user-controlled light/dark toggle.

### Surface & Ink Tokens
| Token | Light Mode (Default) | Dark Mode | Usage |
| --- | --- | --- | --- |
| `--bg-page` | `#ffffff` | `#090a0f` | Main page canvas |
| `--bg-subtle` | `#f4f4f5` | `#141620` | Eyebrow pills, feature panel shell, disabled buttons |
| `--bg-card` | `#ffffff` | `#10121a` | Elevated cards (download cards, feature tab body) |
| `--text-primary` | `#111111` | `#f8fafc` | Headings, active labels, primary body |
| `--text-secondary` | `#52525b` | `#a1a1aa` | Subtitles, descriptions, nav links |
| `--text-muted` | `#71717a` | `#71717a` | Technical tags, footer metadata |
| `--border-subtle` | `rgba(17, 17, 17, 0.08)` | `rgba(255, 255, 255, 0.10)` | Hairline dividers and card borders |
| `--border-strong` | `rgba(17, 17, 17, 0.16)` | `rgba(255, 255, 255, 0.20)` | Hover borders and dashed disabled states |
| `--pill-primary-bg` | `#111111` | `#ffffff` | Primary CTA pills and active tabs |
| `--pill-primary-fg` | `#ffffff` | `#111111` | Text inside primary CTA pills |

### Implementation Rules for Theme & Contrast
1. **Default to Editorial Light:** First-time visitors without a saved `localStorage` preference land on `light` (`<meta name="color-scheme" content="light" />`).
2. **FOUC Prevention:** Sync `<meta name="color-scheme">` from `localStorage` via an inline blocking `<script>` in `<head>` before first paint.
3. **Sync CSS with `<meta>`:** Map `:root` `color-scheme` to the `<meta>` element using `:root:has(> head > meta[name="color-scheme"][content="dark"|"light"])` and `light-dark()` with `@media (prefers-color-scheme: dark)` fallbacks.
4. **Media Stays Obsidian:** Containers holding video or dark device demos use `.obsidian-surface` with `color-scheme: only dark; background: #07080c; color: #f8fafc;` so media framing stays consistent regardless of page theme.

---

## 3. Typography & Hierarchy

- **Primary Font:** `Inter` (`400`, `500`, `600`, `700`) for all headings, navigation, and prose.
- **Monospace Font:** `JetBrains Mono` reserved strictly for technical metadata: platform tags (`ANDROID · MOBILE`, `WINDOWS · HOST`), version labels (`v1.5.0`), and status badges (`IN DEV`).
- **Display Weight & Tracking:** Prefer `font-weight: 500`–`600` with tight negative letter-spacing (`-0.045em` for hero `h1`, `-0.035em` for section `h2`, `-0.055em` for the footer wordmark) instead of heavy `800`/`900` weights.
- **Readable Line Lengths:** Constrain centered subtitles and section headers to `52ch`–`580px` (`max-width`) so text never stretches across ultra-wide viewports.

---

## 4. Layout & Page Architecture

Keep the page width anchored at `min(1140px, calc(100% - 2.5rem))` (`1200px` for the header) and follow a **4-part cadence**:

1. **Sticky Minimal Header (`60px` height)**
   - Translucent page background (`color-mix(in srgb, var(--bg-page) 88%, transparent)`) with `backdrop-filter: blur(14px)` and a `1px` bottom hairline border.
   - Left: Brand icon (`24px`, `border-radius: 6px`) + single-line `white-space: nowrap` brand name.
   - Center: Maximum 3–4 direct anchor links (`Showcase`, `Features`, `Demo Video`, `Download`), collapsing into a `44px`-row mobile drawer below `960px`. Avoid multi-level mega-menus unless strictly needed.
   - Right: Single circular theme toggle (`36px × 36px`), one primary pill CTA (`Download ↓`, hidden below `480px` where hero CTAs take over), and the mobile menu toggle below `960px`.

2. **Hero & 3D Screen Carousel (`#demo`)**
   - Centered eyebrow pill (`v2.0.0 · Local Wi-Fi, Zero Cloud`), tight headline (`clamp(2.65rem, 6vw, 4.75rem)`), 1–2 line subtitle, and 2 pill buttons (`Download` primary + `Explore Screens` secondary).
   - Directly below: the 3D perspective device carousel (`HeroCarousel`) using solid opaque `.obsidian-surface` cards (never translucent side cards that bleed background particles or clip bottom shadows), flanked by compact left/right circular arrows, swipe support, hover/focus pause, and an accessible Play/Pause toggle.

3. **Single Tabbed Feature Panel (`#features`)**
   - Instead of repeating feature cards down the page, group all capabilities into **one unified panel** (`.feature-panel`):
     - Top: Centered pill tabs (`role="tablist"` / `role="tab"` / `aria-selected`) turning into a horizontally scrollable snap rail below `600px`.
     - Body (`.feature-panel-body`): 2-column grid (`1.15fr` copy on left, `0.85fr` real device screenshot on right, collapsing to `1fr` below `960px`).
     - Copy stays concise: 1 heading, 1-line summary, and 4 crisp bullet points.

4. **Narrated Demo Video (`#video-demo`) & Download Grid (`#downloads`)**
   - Clean `.obsidian-surface` video container (`max-width: 980px`, `16:9` aspect ratio) with a subtle metadata header bar.
   - Responsive `repeat(auto-fit, minmax(280px, 1fr))` download grid (`border-radius: 20px`, `padding: 24px`) plus a compact collapsible `<details>` first-time setup guide.
   - **Honest Readiness States:**
     - **Released platforms:** Solid primary pill button (`Download APK ↓`, `Download .EXE ↓`, `Download TV APK ↓`).
     - **Upcoming / WIP platforms:** Explicit `IN DEV` pill badge in the card header + dashed muted `.pill-btn-disabled` (`In Development`, `aria-disabled="true"`). Never link a button to a broken or placeholder URL.

5. **Monumental Wordmark Footer**
   - Top hairline border, full-width tight-tracked brand wordmark (`clamp(2rem, 10.2vw, 8.2rem)` sized so it never clips horizontally), and a slim bottom bar with version info and repository links.

---

## 5. Motion & Ambient Canvas Discipline

- **Ambient Background (`DotMatrixCanvas`):**
  - Stratified Halton distribution of short rounded micro-dashes (`3.4px–7px`) that form a smooth, spring-damped **magnetic halo** around the cursor (`ringRadius ~ 118px`, radial alignment, tangential swirl, and velocity stretch).
  - **Center Breathing Zone:** Soft elliptical alpha mask keeps the central headline/CTA box legible at all times.
  - **Theme Persistence:** Swap color palettes via ref without resetting particle velocities when toggling light/dark mode.
- **Compositor-Only Transitions:** Animate only `opacity` and `transform` (`translateY(-1px)` / `translateY(-2px)` on hover, `0.15s–0.2s ease`).
- **Reduced Motion:** Always check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` in canvas/carousel loops (render static canvas + default carousel to paused) and honor `@media (prefers-reduced-motion: reduce)` in CSS.

---

## 6. Agent Pre-Flight Verification Checklist

Before considering any UI change complete, verify:
- [ ] **No AI Clichés:** No gradient headlines, no neon glow spam, no invented metrics or filler copy.
- [ ] **Real Media:** All `<img>` and `<video>` assets load cleanly (`naturalWidth > 0`, `readyState >= 2`) with accurate alt text.
- [ ] **Theme Parity:** Both `light` (default) and `dark` modes have crisp contrast, and `.obsidian-surface` stays dark in both.
- [ ] **Responsive Integrity:** Header, Feature Panel (`1fr` stack), Download Grid, and Monumental Wordmark fit cleanly at `1440px`, `768px`, and `375px` with zero horizontal overflow or text clipping.
- [ ] **Clean Build & Runtime:** `npm run build` (`tsc && vite build`) passes with zero errors, and headless browser inspection reports zero console or network errors.

