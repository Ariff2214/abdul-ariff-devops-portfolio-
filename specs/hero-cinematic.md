# Hero Spec — Cinematic Edition (`#home`, `src/sections/Hero.jsx`)

Implementation contract for the ~100vh hero. All tokens from `DESIGN.md` §2. All copy from `src/data/profile.js` — **no new facts, links, or numbers**. Full-page semantics/a11y stay as in `specs/sections.md` §4. This file is the per-component companion to `DESIGN.md`.

Global motion constants used below:
```js
const EASE = [0.16, 1, 0.3, 1]            // --ease-expo
const enter = (delay, y = 14) => reduceMotion ? {} : {
  initial: { opacity: 0, y, clipPath: 'inset(0 0 100% 0)' },
  animate: { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' },
  transition: { duration: 0.6, delay, ease: EASE },
}
const float = (dur, dist = 6) => reduceMotion ? {} : {
  animate: { y: [0, -dist, 0] },
  transition: { duration: dur, repeat: Infinity, ease: 'easeInOut' },
}
```
CSS default state is always `opacity: 1; transform: none` so a JS/motion failure never blanks content.

---

## 1. Hero shell + backdrop layers

```css
.hero { position: relative; isolation: isolate; overflow: clip;
  min-height: 100vh; min-height: 100svh;
  padding-top: clamp(6.5rem,12vw,9rem);
  padding-bottom: clamp(4rem,8vw,6rem);
  background: radial-gradient(120% 90% at 72% 8%, #060B14 0%, var(--void) 62%, var(--bg) 100%); }
.hero__grid { display: grid; grid-template-columns: 1fr; gap: clamp(2.5rem,6vw,4.5rem); align-items: center; }
```
Backdrop stack (all `aria-hidden="true"`, `pointer-events:none`, z-index below content):

| Layer | CSS | Motion |
| --- | --- | --- |
| `.hero__ambient` | `position:absolute; inset:-10%; background: radial-gradient(60% 50% at 78% 30%, rgba(77,163,255,0.16), transparent 70%); filter: blur(80px); opacity:0.28` | opacity 0→1 @0.00/0.90s; drift `translate3d` 14s alternate |
| `.hero__ray--a/b` | two skewed `linear-gradient` wedges, `rgba(34,211,238,0.05)`, `filter: blur(40px)`, `opacity:0.5`, `transform: skewX(-18deg)`, one at left 12%, one at right 82% | drift 14s / 18s alternate; no gradient text, no stripes |
| `.hero__particles` | ≤14 spans, 1–2px, `--cyan`/`--ink-3`, opacity 0.25–0.5, distributed in right 60% | drift 20s; reduced-motion → static |
| `PointerGlow` (existing) | keep `(pointer:fine)` only, max opacity 0.12 | disabled reduced motion |

Grid by breakpoint (see `DESIGN.md` §4): ≥1280 `1.05fr/0.95fr`; 1024–1279 `1.15fr/0.85fr`; single column <1024, text then portrait. Container `min(1320px, 100% - 2*clamp(1.25rem,4vw,4rem))`.

---

## 2. Availability badge

Copy: **`Available for Opportunities`** — user-specified UI label, factually consistent with `profile.availability` (which remains the canonical string used in Contact). Dot + text, never color-only.

```css
.hero__badge { display:inline-flex; align-items:center; gap:.55rem;
  padding:.45rem .8rem; border-radius:999px;
  background: rgba(6,11,20,.62); backdrop-filter: blur(14px);
  border:1px solid var(--cyan-line);
  font-family:var(--font-mono); font-size:.6875rem; font-weight:500;
  letter-spacing:.12em; text-transform:uppercase; color:var(--ink); }
.hero__badge-dot { width:7px; height:7px; border-radius:50%;
  background:var(--cyan); box-shadow:0 0 0 4px var(--cyan-tint), 0 0 12px var(--cyan); }
```
- Framer: `enter(0.20, 12)`.
- Glow: dot `box-shadow` breathes 3s (opacity 1→0.6→1); reduced motion → static.
- Badge is non-interactive `<p>`/`<span>` — no button, no fake link. Min height 32px (not a control).

---

## 3. Headline stack

DOM order inside the left column:

```jsx
<motion.p className="hero__hi" {...enter(0.28, 10)}>Hi, I'm</motion.p>
<motion.h1 id="hero-title" className="hero__name" {...enter(0.34, 16)}>
  <span className="hero__name-solid">S. Abdul </span>
  <span className="hero__name-glow">Ariff</span>
</motion.h1>
<motion.span className="hero__underline" aria-hidden="true" {...uline} />
<motion.p className="hero__roles" {...enter(0.50, 14)}>
  <span>Aspiring DevOps Engineer</span>
  <span className="hero__roles-sep"> / </span>
  <span>Cloud &amp; Automation Enthusiast</span>
</motion.p>
<motion.p className="hero__intro" {...enter(0.58, 14)}>{profile.heroIntro}</motion.p>
```

```css
.hero__hi { color:var(--ink-3); font-size:clamp(.95rem,1.3vw,1.1rem); letter-spacing:.01em; }
.hero__name { margin-top:.5rem; font-size:clamp(3.25rem,6.6vw,6rem);
  font-weight:700; line-height:.98; letter-spacing:-.04em;
  overflow-wrap:anywhere; text-wrap:balance; }
.hero__name-solid { color:var(--ink); }
.hero__name-glow {                     /* ONLY gradient-text instance on the site */
  background:linear-gradient(100deg, var(--accent) 0%, var(--cyan) 100%);
  -webkit-background-clip:text; background-clip:text; color:transparent; }
.hero__underline { display:block; width:min(280px,60%); height:2px; margin-top:.85rem;
  border-radius:2px; transform-origin:left;
  background:linear-gradient(90deg, var(--cyan), transparent);
  box-shadow:0 0 14px var(--cyan-line); }
.hero__roles { margin-top:1.1rem; font-size:clamp(1.05rem,1.8vw,1.4rem);
  font-weight:500; line-height:1.35; letter-spacing:-.02em; color:var(--ink-2); }
.hero__roles span:first-child { color:var(--ink); }
.hero__roles-sep { color:var(--accent); }
.hero__intro { margin-top:1.25rem; max-width:52ch; color:var(--ink-2);
  font-size:clamp(.9rem,1.05vw,1rem); font-weight:300; line-height:1.7; text-wrap:pretty; }
```
- Underline Framer: `initial:{scaleX:0}`, `animate:{scaleX:1}`, `transition:{duration:0.7, delay:0.42, ease:EASE}`; reduced motion → `scaleX:1`.
- Roles split `profile.headline` on ` | ` into two lines never new copy; keep the separator visible (not CSS-only).
- Light sweep overlay on `.hero__name` at t=1.35s: pseudo-element `background:linear-gradient(100deg, transparent, rgba(34,211,238,.14), transparent)`, `translateX(-120%→120%)`, 0.90s, once, `aria-hidden`, reduced motion → omitted.

---

## 4. CTA group

Three real anchors in order (`profile.resumePath` / `profile.resumeFileName` for the resume):

```jsx
<motion.div className="hero__actions" {...enter(0.66, 12)}>
  <a className="btn-primary" href="#projects">Explore My Work <ArrowRight/></a>
  <a className="btn-ghost" href={profile.resumePath} download={profile.resumeFileName}>Download Resume <Download/></a>
  <a className="btn-ghost" href="#contact">Let's Connect <ArrowUpRight/></a>
</motion.div>
```
```css
.hero__actions { display:flex; flex-wrap:wrap; gap:.75rem; margin-top:1.75rem; }
.btn-primary, .btn-ghost { min-height:44px; display:inline-flex; align-items:center; gap:.5rem;
  padding:.7rem 1.1rem; border-radius:4px; font-weight:600; font-size:.875rem;
  transition: transform 250ms var(--ease-out), box-shadow 250ms var(--ease-out),
              border-color 250ms var(--ease-out); }
.btn-primary { background:var(--ink); color:var(--bg); border:1px solid var(--ink); }
.btn-primary:hover { transform:translateY(-1px); box-shadow:0 0 22px rgba(77,163,255,.35); }
.btn-ghost { background:rgba(6,11,20,.5); color:var(--ink); border:1px solid var(--line); }
.btn-ghost:hover { border-color:var(--cyan-line); box-shadow:0 0 18px rgba(34,211,238,.18); }
```
- Stagger children 80ms via `motion` variants (`staggerChildren: 0.08`).
- Below 480px wrap to two rows; every target ≥44px; focus-visible = 2px cyan outline + 2px offset.
- Icons from lucide (`ArrowRight`, `Download`, `ArrowUpRight`) are `aria-hidden`.

---

## 5. Portrait: frame, halo, rim light, mask reveal, float/parallax

```jsx
<motion.div className="hero__portrait-shell" style={{ y: portraitY }} {...photoReveal}>
  <div className="hero__halo" aria-hidden="true" />
  <div className="hero__rim" aria-hidden="true" />
  <img className="hero__portrait" src={profile.imagePath} alt={profile.name}
       loading="eager" decoding="async" />
  <span className="hero__sweep" aria-hidden="true" />
  {/* icons §6 */}
</motion.div>
<p className="mono-label hero__caption">{profile.location}</p>
```

```css
.hero__portrait-shell { position:relative; width:min(100%,520px); margin-inline:auto; }
.hero__halo { position:absolute; inset:-16% -12%; z-index:-2; border-radius:50%;
  background:radial-gradient(ellipse at 50% 60%, var(--cyan-tint), var(--accent-tint) 45%, transparent 70%);
  filter:blur(40px); opacity:.30; }
.hero__rim { position:absolute; inset:-1px; z-index:-1; border-radius:12px;
  background:linear-gradient(160deg, var(--cyan), var(--accent) 45%, transparent 70%);
  opacity:.55; filter:blur(1px); }
.hero__portrait { position:relative; z-index:1; display:block; width:100%; height:auto;
  max-height:min(62vh,560px); object-fit:contain; border-radius:8px;
  -webkit-mask-image:radial-gradient(ellipse 78% 82% at 50% 42%, #000 55%, transparent 100%);
  mask-image:radial-gradient(ellipse 78% 82% at 50% 42%, #000 55%, transparent 100%);
  filter:drop-shadow(0 0 28px rgba(34,211,238,.18)) saturate(.95) contrast(1.03); }
```
- **Natural proportions:** no `aspect-ratio: 4/5`, no `object-fit: cover`, no stretch. The image keeps its intrinsic ratio. The mask only fades edges — it never crops content. If `profile.png` is transparent, the same stack composites cleanly.
- Reveal: `photoReveal` = `initial:{opacity:0, scale:1.06, clipPath:'inset(0 0 100% 0)'}`, `animate:{opacity:1, scale:1, clipPath:'inset(0 0 0 0)'}`, `transition:{duration:1.1, delay:0.10, ease:EASE}`. Reduced motion → no props (instant visible).
- Float: outer wrapper `float(6, 6)`; inner shell stays untransformed so parallax doesn't fight the float.
- Parallax (pointer:fine, non-reduced): `useMotionValue`/`useSpring` mapping pointer offset from hero center to `y`/`x` of ±(10–16px) on a wrapper; icons use their own per-icon factor from §6 (`mv * factor`). No scroll-jacking.
- Caption: mono `--ink-3`, centered, `margin-top:.85rem`, text `profile.location`.

---

## 6. Floating tech icons (exact 6, factual)

Marks: **Linux, AWS, Docker, Git, Kubernetes, Terraform** — all appear in `profile.js` (`skillGroups` + `heroIntro`). Local inline SVG paths (no new dependency; extend `BrandIcons.jsx` pattern). Each is decorative → `aria-hidden="true"`, no link, no button (names are already in Skills section).

```css
.hero__icon { position:absolute; z-index:3; display:grid; place-items:center;
  border-radius:14px; background:rgba(6,11,20,.62); backdrop-filter:blur(14px);
  border:1px solid var(--accent-line); color:var(--cyan);
  box-shadow:0 0 18px rgba(34,211,238,.16); }
.hero__icon svg { width:55%; height:55%; stroke:currentColor; fill:none; }
```

| Icon | left / top | size | delay | parallax | float |
| --- | --- | --- | --- | --- | --- |
| Linux | `-10% / 10%` | 48px | 0.86s | 0.03 | 5.0s |
| AWS | `88% / 2%` | 52px | 0.97s | 0.05 | 6.5s |
| Docker | `-16% / 46%` | 46px | 1.08s | 0.02 | 4.5s |
| Git | `92% / 40%` | 46px | 1.19s | 0.04 | 5.8s |
| Kubernetes | `0% / 86%` | 44px | 1.30s | 0.02 | 7.0s |
| Terraform | `80% / 90%` | 44px | 1.41s | 0.03 | 6.2s |

- Entrance: scale 0.8→1 + opacity 0→1, duration 0.5s, `delay` from table, `ease: EASE`; then continuous `float(dur, 8)` (transform only).
- Clamp offsets to the container gutter — no chip may extend past the viewport edge at 1024px.
- `<768px`: keep Linux / Docker / Git only at 36px, static (no float/parallax), offsets pulled inside the shell. `<480px`: hide all chips.

---

## 7. Horizon / Earth glow

```css
.hero__horizon { position:absolute; left:-10%; right:-10%; bottom:0;
  height:clamp(140px,26vh,260px); z-index:0; pointer-events:none; overflow:hidden; }
.hero__horizon-arc { position:absolute; left:8%; right:8%; bottom:-42%; height:80%;
  border:1px solid var(--cyan-line); border-radius:50%; opacity:.45; }
.hero__horizon-glow { position:absolute; left:18%; right:10%; bottom:-38%; height:76%;
  border-radius:50%; filter:blur(60px); opacity:.35;
  background:radial-gradient(ellipse at 50% 0%, var(--cyan-tint), var(--accent-tint) 42%, transparent 72%); }
.hero__horizon-fade { position:absolute; inset:0;
  background:linear-gradient(0deg, transparent 0%, var(--void) 100%); opacity:.55; }
```
- Wrap all three in `aria-hidden="true"`. Sits behind text/portrait (z-index 0 vs content z-index 2).
- Reveal: opacity 0→1 @0.95s / 0.90s. Continuous: `opacity .35→.28→.35` 8s breathe. Reduced motion → static at final opacity.
- No repeating-linear-gradient stripes, no blueprint grid, no grain filter.

---

## 8. Stats panel (real numbers only)

Derived from data, not invented: `projects.length === 3`, `experience.length === 1`, `education[0].degree` contains `B.Tech`.

```jsx
<motion.div className="hero__stats" {...enter(1.10, 10)}>
  <div><strong>03</strong><span>Projects</span></div>
  <div><strong>01</strong><span>Internship</span></div>
  <div><strong>B.Tech</strong><span>CSE · 2024–2028</span></div>
</motion.div>
```
```css
.hero__stats { display:flex; gap:clamp(1rem,3vw,2rem); align-items:baseline;
  padding:.75rem 1rem; border-top:1px solid var(--line);
  background:linear-gradient(90deg, rgba(6,11,20,.62), transparent); backdrop-filter:blur(14px); }
.hero__stats strong { display:block; font-family:var(--font-mono); font-weight:500;
  font-size:clamp(1.05rem,1.6vw,1.35rem); color:var(--ink); letter-spacing:-.02em; }
.hero__stats span { display:block; margin-top:.2rem; font-family:var(--font-mono);
  font-size:.625rem; letter-spacing:.14em; text-transform:uppercase; color:var(--ink-3); }
```
- No percentage bars, no counters beyond the static three facts, no card shadow. Numbers + labels both visible (not color-only). Desktop: bottom-left of container. `<768px`: static flow after portrait, 3-across.

---

## 9. Scroll cue

```jsx
<motion.a className="hero__scroll" href="#about" aria-label="Scroll to About" {...enter(1.18, 10)}>
  <span className="hero__scroll-line" aria-hidden="true" />
  <span>Scroll to explore</span>
</motion.a>
```
```css
.hero__scroll { display:inline-flex; flex-direction:column; align-items:center; gap:.5rem;
  min-height:44px; color:var(--ink-3); font-family:var(--font-mono);
  font-size:.625rem; letter-spacing:.14em; text-transform:uppercase; }
.hero__scroll-line { width:1px; height:32px; background:linear-gradient(var(--cyan), transparent);
  transform-origin:top; }
```
- Line scaleY pulses 2.4s (transform only); reduced motion → static full line.
- Positioned centered bottom (24px) ≥768px; normal flow <768px. Real anchor to `#about`; label visible or via `aria-label` with visible companion text.

---

## 10. Social links (bottom-right)

Only the three real links from `profile.js`: `profile.linkedin`, `profile.github`, `profile.emailHref` (no phone, no new channel). Use existing `Github`/`Linkedin` from `BrandIcons.jsx` + lucide `Mail`.

```jsx
<motion.nav className="hero__social" aria-label="Social links" {...enter(1.26, 10)}>
  <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><Linkedin/></a>
  <a href={profile.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer"><Github/></a>
  <a href={profile.emailHref} aria-label="Email"><Mail/></a>
</motion.nav>
```
```css
.hero__social { display:flex; gap:.35rem; }
.hero__social a { display:grid; place-items:center; width:44px; height:44px;
  border:1px solid var(--line); border-radius:10px; color:var(--ink-2);
  background:rgba(6,11,20,.62); backdrop-filter:blur(14px);
  transition:color 250ms var(--ease-out), border-color 250ms var(--ease-out); }
.hero__social a:hover { color:var(--cyan); border-color:var(--cyan-line); }
.hero__social svg { width:18px; height:18px; }
```
- External links declare `target="_blank" rel="noopener noreferrer"`; visible icon + `aria-label` (safe because icons are the only content but each has an explicit accessible name). 44×44 hit areas.
- Desktop bottom-right of container; `<768px` normal-flow row after stats, centered.

---

## 11. Mobile simplifications (<768px, and <480px)

- Single column, text then portrait; no absolute bottom-zone overlap — stats → scroll cue → socials in normal flow after portrait/caption.
- Portrait `min(100%,280px)` at ≥480px, `min(100%,240px)` below 480px; float and parallax off; halo/rim retained at reduced opacity.
- Icons: Linux/Docker/Git at 36px static; hidden <480px.
- Particles ≤6; rays reduced to one; horizon height clamp(110px,18vh,160px).
- H1 keeps `clamp` floor `3.25rem` but `overflow-wrap:anywhere` guards 320px; role lines stack; CTAs wrap to two rows, all ≥44px.
- Reduced motion wins over all of the above: instant visibility, no loops.

**Verification status: verified** — derived from `DESIGN.md`, `specs/sections.md`, `profile.js`, the current `Hero.jsx`/`BrandIcons.jsx`/`index.css`, and computed contrast ratios; not yet QA'd against implementation (Phase 3).
