# Design System — S. Abdul Ariff Portfolio · CINEMATIC EDITION

> Supersedes the previous "restrained console" direction where they conflict. This contract is implementation-ready: exact tokens, scales, grids, layer order, and motion timings. Source of truth for every fact and link remains `src/data/profile.js` + `specs/sections.md`. No invented resume facts, no fake percentages, no new links, no new API contract.

## 1. Direction

**Premium futuristic cinematic, not a template and not a card grid.** Scene sentence: a recruiter opens the page at night on a dark laptop; the screen is near-black, a real human portrait is lit from below by a cold Earth-rim glow, and blue/cyan light moves slowly across the frame. The interface should feel like a film still with precise engineering typography layered on top.

- Register: **brand** (portfolio — design *is* the product). Color strategy: **Committed-dark** — the surface is deep black; blue/cyan light is the identity, violet is a trace.
- Keep the existing semantic structure of all 9 sections (`#home` + About, Skills, Projects, Experience, Education, Certifications, Journey, Contact) and every a11y rule in `specs/sections.md`. This document changes atmosphere, hierarchy, and motion — not content or markup semantics.
- Backward-compat: keep token *names* (`--bg`, `--ink`, `--accent`, `--ease-out`, …) so existing components only need value updates. Add `--cyan`, `--violet`, `--void`, `--cyan-tint`, `--cyan-line`, `--ease-expo`.

## 2. Token Table (measured WCAG 2.1 ratios)

Canonical hex. Ratios measured against `--bg #02050A`.

| Token | Hex | Role | Ratio on `--bg` |
| --- | --- | --- | --- |
| `--void` | `#000000` | Deepest backdrop / loader / top of hero | 21.0:1 w/ ink |
| `--bg` | `#02050A` | Page base — near-black, cool, **no warm tint** | — |
| `--bg-raised` | `#060B14` | Alternating section wash | — |
| `--surface` | `#0A111C` | Panels, mobile menu, icon chips, stats panel | — |
| `--surface-hover` | `#101A29` | Hover fill only | — |
| `--line` | `#1B2940` | 1px hairlines, dividers, tag borders | — |
| `--ink` | `#F4F7FB` | Headings, body, primary button label | **19.00:1** |
| `--ink-2` | `#C3CDDA` | Secondary text, intro, nav idle | **12.70:1** |
| `--ink-3` | `#9AA7B7` | Metadata, dates, captions, mono labels | **8.35:1** |
| `--accent` | `#4DA3FF` | Electric blue — primary signal, glow, active indicator | **7.78:1** |
| `--cyan` | `#22D3EE` | Cyan — name-highlight end, underline, horizon, rim light | **11.30:1** |
| `--violet` / `--accent-2` | `#8B5CF6` | **Very sparing** (≤3% of viewport): one glow accent only | 4.82:1 — never body text |
| `--accent-tint` | `rgba(77,163,255,0.10)` | Fills, focus halos, ambient washes | — |
| `--cyan-tint` | `rgba(34,211,238,0.10)` | Rim light, badge fill, horizon core | — |
| `--accent-line` | `rgba(77,163,255,0.38)` | Hairline borders, chip borders | — |
| `--cyan-line` | `rgba(34,211,238,0.45)` | Underline, active nav, section rule | — |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | UI entrances, hovers | — |
| `--ease-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Hero reveal, clip-path, scale settle | — |

**Fill rule:** never put white text on blue or cyan (white/`#4DA3FF` = 2.63:1, white/`#22D3EE` = 1.81:1 — both fail). Primary button stays `--ink` fill + `--bg` text (19:1). If a cyan-filled element is ever needed, use `--bg` text (11.62:1). Accent colors appear as *text on dark*, hairlines, dots, and glows — never as a text background.

**Glass:** permitted only for sticky navbar, mobile menu, badge, icon chips, and stats panel: `rgba(6,11,20,0.62)` + `backdrop-filter: blur(14px)` + 1px `--line`. No decorative glass cards anywhere else.

> **GRADIENT TEXT — EXPLICIT SCOPED EXCEPTION.** `background-clip: text` + gradient is normally banned, and remains banned across the entire site. It is now allowed **ONLY** on the final name segment in the hero H1 (blue → cyan). No section heading, CTA, stat, link, or badge may use it. This override is a direct user requirement.

## 3. Typography (Sora + JetBrains Mono already loaded)

Font URL (keep): `https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Sora:wght@300;400;500;600;700&display=swap`

| Role | Family / weight | Exact size | Line-height | Tracking |
| --- | --- | --- | --- | --- |
| Availability badge | JetBrains Mono 500 | `0.6875rem` | 1.4 | `0.12em`, uppercase |
| “Hi, I'm” | Sora 400 | `clamp(0.95rem, 1.3vw, 1.1rem)` | 1.4 | `0.01em` |
| **Hero name (H1)** | Sora 700 | `clamp(3.25rem, 6.6vw, 6rem)` — **hard max 6rem** | 0.98 | `-0.04em` (floor, never tighter) |
| Role lines | Sora 500 | `clamp(1.05rem, 1.8vw, 1.4rem)` | 1.35 | `-0.02em` |
| Hero intro | Sora 300/400 | `clamp(0.9rem, 1.05vw, 1rem)` | 1.7 | `0` |
| CTA label | Sora 600 | `0.875rem` | 1 | `0` |
| Mono labels / stats / dates | JetBrains Mono 500 | `0.6875–0.75rem` | 1.4 | `0.14em`, uppercase |
| Section h2 | Sora 600 | `clamp(2.25rem, 4.6vw, 3.5rem)` | 1.08 | `-0.035em` |
| Item h3 | Sora 600 | `clamp(1.125rem, 2vw, 1.375rem)` | 1.25 | `-0.02em` |

- `text-wrap: balance` on h1–h3; `text-wrap: pretty` on prose. Prose max 65ch; hero intro max 52ch.
- `overflow-wrap: anywhere` on the H1 and long tags. Verify no overflow at 360/390/768/1024/1440px and 200% zoom.
- Mono is data/labels only — never body prose, never an eyebrow above every section.

## 4. Hero Grid & Breakpoints

Hero shell: `min-height: 100svh` (fallback `100vh`), `padding-top: clamp(6.5rem, 12vw, 9rem)` for the 72px sticky navbar, container `width: min(1320px, calc(100% - 2 * clamp(1.25rem, 4vw, 4rem)))`. DOM order = visual order at every width: **text first, portrait second** (drop the old `order: -1`).

| Width | Grid | Portrait | Notes |
| --- | --- | --- | --- |
| **≥1280** | `minmax(0, 1.05fr) minmax(0, 0.95fr)`, gap `clamp(3rem,5vw,5rem)` | max 520px | Icons in full 6-icon orbit; bottom zones absolute inside hero |
| **1024–1279** | `minmax(0, 1.15fr) minmax(0, 0.85fr)`, gap `clamp(2.5rem,4vw,3.5rem)` | max 420px | Full icons; horizon height clamp(140px,24vh,240px) |
| **768–1023** | single column, text → portrait, centered | max 380px | Bottom zones become static flow; 4 icons (drop Git, Terraform) |
| **<768** | single column, text → portrait, centered | `min(100%,280px)` ≥480 · `min(100%,240px)` <480 | 3 static icons; no parallax; stats 3-across; socials in row |

Bottom zone: horizon glow spans full hero width at `bottom: 0`; stats panel anchored bottom-left of container; scroll cue centered at `bottom: 24px`; social links bottom-right. At `<768px` all four become normal-flow blocks after the portrait — no absolute overlap.

## 5. Portrait, Icons, Horizon

**Portrait layers, bottom → top** (all in `src/sections/Hero.jsx`):
1. Ambient wash — elliptical blue radial, `blur(80px)`, opacity ≤0.28, `aria-hidden`.
2. Halo ring — elliptical cyan ring behind head/shoulders, `blur(40px)`, opacity ≤0.30.
3. Rim light — 1px cyan→blue gradient border + `drop-shadow(0 0 28px rgba(34,211,238,0.18))`.
4. **Photo** — `/images/profile.png`, natural aspect ratio preserved, `object-fit: contain`, `width:100%; height:auto; max-height:min(62vh,560px)`. **No forced 4/5 crop, no stretch.** If PNG has transparency, composite directly; otherwise apply `mask-image: radial-gradient(ellipse 78% 82% at 50% 42%, #000 55%, transparent 100%)` so edges melt into black. `alt={profile.name}`, `loading="eager"`, `decoding="async"`.
5. Light sweep — one-shot gradient band, `aria-hidden` (see §6).
6. Floating tech icons (below).
7. Location caption — mono `--ink-3`, `profile.location`.

**Icon placement** — 6 factual chips only: **Linux, AWS, Docker, Git, Kubernetes, Terraform** (all present in `profile.js` skills/summary). Local inline SVG marks, `aria-hidden="true"` (names already appear in Skills), 1px `--accent-line` border, `--surface` glass fill, soft cyan glow. Positions are % of the portrait shell box:

| Icon | left / top | size | reveal delay | parallax factor |
| --- | --- | --- | --- | --- |
| Linux | `-10% / 10%` | 48px | 0.86s | 0.03 |
| AWS | `88% / 2%` | 52px | 0.97s | 0.05 |
| Docker | `-16% / 46%` | 46px | 1.08s | 0.02 |
| Git | `92% / 40%` | 46px | 1.19s | 0.04 |
| Kubernetes | `0% / 86%` | 44px | 1.30s | 0.02 |
| Terraform | `80% / 90%` | 44px | 1.41s | 0.03 |

Keep every chip inside the container gutter — clamp offsets so nothing crosses the viewport edge (no `overflow-x: hidden` band-aid). `<768px`: show Linux/Docker/Git only at 36px, static, offsets pulled inside shell bounds; `<480px`: hide chips entirely.

**Horizon / Earth glow:** a wide flat ellipse at hero bottom, centered ~70% x. Layers: one 1px cyan arc (`border-radius: 50%`, opacity ≤0.5), a `blur(60px)` cyan/blue radial beneath it (opacity ≤0.35), and a faint `--void` fade above. `aria-hidden`, `pointer-events: none`, sits behind all text. No repeating-linear-gradient stripes, no grid overlay, no grain filter. Ambient rays = 2–3 very low-opacity skewed radial washes, slow drift.

**Sparse particles:** ≤14 dots, 1–2px, low opacity, pure CSS/absolute divs — no canvas, no library. All ambient layers disabled under reduced motion.

## 6. Animation Choreography

Entrances use `ease: [0.16, 1, 0.3, 1]` (`--ease-expo`) unless noted; times are seconds from hero mount / loader exit. Every reveal enhances an already-visible DOM default (`opacity: 1; transform: none` in CSS); Framer Motion supplies `initial`/`animate` only when motion is allowed.

| t | Element | From → To | Duration |
| --- | --- | --- | --- |
| 0.00 | Ambient wash + rays | opacity 0→1 | 0.90s |
| 0.10 | Photo | `clipPath inset(0 0 100% 0)→inset(0 0 0 0)`, `scale 1.06→1`, opacity 0→1 | 1.10s |
| 0.20 | Badge | y 12→0, opacity 0→1 | 0.50s |
| 0.28 | “Hi, I'm” | y 10→0, opacity 0→1 | 0.50s |
| 0.34 | Name | clip-path wipe + y 16→0 | 0.70s |
| 0.42 | Cyan underline | `scaleX 0→1`, origin left | 0.70s |
| 0.50 | Role lines | y 14→0, opacity 0→1 | 0.60s |
| 0.58 | Intro | y 14→0, opacity 0→1 | 0.60s |
| 0.66 | CTAs | y 12→0, opacity 0→1, 80ms stagger | 0.50s ea. |
| 0.86–1.41 | Icons | scale 0.8→1, opacity 0→1, 110ms stagger (table §5) | 0.50s ea. |
| 0.95 | Horizon glow | opacity 0→1 | 0.90s |
| 1.10 | Stats / scroll cue / socials | y 10→0, opacity 0→1, 80ms stagger | 0.50s ea. |
| 1.35 | Light sweep (once) | `translateX(-120%→120%)`, opacity 0→0.9→0 across name + portrait | 0.90s |

**Continuous (subtle, transform/opacity only):** rays drift 14s alternate; portrait float ±6px / 6s; icon bob ±8px / 4–7s (staggered); particles drift 20s; horizon breathe 8s. Keep `will-change` scoped to actively animating layers only.

**Reduced motion (`prefers-reduced-motion: reduce` + `useReducedMotion()`):** no loader, no clip-path/scale/translate, no light sweep, no continuous loops, no parallax; a single opacity crossfade ≤200ms; `scroll-behavior: auto`; all content visible immediately. Information is never conveyed by motion alone.

## 7. Sections (semantics unchanged, atmosphere upgraded)

Keep every section, id, heading, copy block, and a11y rule from `specs/sections.md`. Apply:

- Deep-black background with a single very subtle blue radial wash per 2–3 sections (not per section, not an eyebrow on every section).
- Section h2 gets a short 32px 1px `--cyan-line` rule **below** the title (never a side-stripe border).
- Reveal: `translateY(16px)→0` + opacity, 600ms `--ease-out`, 70ms item stagger, fires once at ~15% into view.
- Hover glow only on genuinely interactive elements (links, tags on focus, project panel focus-within). Tags remain non-interactive `<span>`s. No whole-panel click targets.
- No cards-in-cards, no fake percentages/proficiency bars, no gradient text outside the hero name, no numbered eyebrows except the real project sequence `01–03` and the ordered journey timeline.
- Navbar: `AA` square + `S. Abdul Ariff` (left) · centered anchors from `navSections` (7 links) · right `Download Resume` using `profile.resumePath` with `download`. Fixed 72px desktop / 64px mobile, `rgba(6,11,20,0.62)` + `blur(14px)` + 1px `--line`; 2px cyan active underline via `layoutId` + `aria-current="location"`. Hamburger <768px (768–1023 compact links, fall back to hamburger on measured overflow). Escape / outside-click / focus-return / body-scroll-lock per existing spec.

## 8. Responsive & Accessibility (unchanged guarantees)

- One `<h1>` (hero name); one `<h2>` per section; `<h3>` for items. Landmarks `<header>/<main>/<section aria-labelledby>/<nav aria-label="Primary">/<footer>`; skip link is first focusable node.
- `:focus-visible` = 2px `--cyan` outline, 2px offset, never removed. All controls ≥44×44px. Decorative SVGs/layers `aria-hidden="true"`.
- Status badge pairs dot with visible text; icons and stats have visible text labels; no color-only meaning. Form: `<label for>`, `aria-invalid`, `aria-describedby`, `role="alert"`, `aria-live="polite"`.
- Nav active state uses `aria-current` + underline (not color alone); links keep visible text. Hover affordances have keyboard/focus equivalents.
- Test 360/390/768/1024/1440px and 200% zoom: no horizontal overflow, no overlap, all CTAs reachable, H1 never clipped.

## 9. Performance Budget

Lighthouse target 100s. ≤4 blur layers, ≤14 particles, no canvas, no scroll-jacking, no cursor replacement. Looping motion uses transform/opacity only. Profile image is the only eager image. Prefer CSS keyframes for ambient loops and Framer Motion for entrances. `aria-hidden` decorative layers skip paint work where possible.

## 10. Implementation Map (design-phase docs only)

Design phase wrote only: `DESIGN.md` (this file) and `specs/hero-cinematic.md`. Frontend implements in `src/index.css`, `src/sections/Hero.jsx`, `src/components/Navbar.jsx`, plus existing section components — same file map as §10 of the prior contract. No `src/**` or `index.html` edits were made by the design phase.

**Verification status: verified** — written from the loaded impeccable skill, the reference description + programmatic palette analysis, actual project tokens/CSS, and computed WCAG ratios; not yet QA'd against a live implementation (Phase 3).
