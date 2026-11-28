# Section Specifications — Single-Page Portfolio

All copy below is final. Use it verbatim; do not invent facts, numbers, or milestones. `src/data/profile.js` is the content source — update it to match this file where wording differs. Design tokens come from `DESIGN.md`.

Page order: loader overlay → `#home` → `#about` → `#skills` → `#projects` → `#experience` → `#education` → `#certifications` → `#journey` → `#contact` → footer.

---

## 1. Loader — `src/components/Loader.jsx`

**Layout:** fixed inset-0, `--bg`, z-index above navbar (use scale: content 0 → dropdown 10 → sticky 40 → modal-backdrop 90 → modal 100 → toast 110 → tooltip 120; loader = 100). Centered stack: name in Sora 500 `clamp(1rem,3vw,1.25rem)` tracking `-0.02em`; below it a 160px 1px rail in `--line` with an accent fill scaling 0→1; below the rail a JetBrains Mono `0.75rem` counter `00 → 100` right-aligned. No logo, no progress bar cliché beyond the single hairline.

**Copy:** `S. Abdul Ariff`, counter `00`–`100`. No other text.

**States:**
- First visit in a tab session: overlay visible, counter animates 0→100 over 1100ms with `ease-out`; at 100% hold 80ms, fade overlay 300ms, then unmount.
- Same-session revisit: `sessionStorage.getItem('aa-intro-seen') === '1'` → render nothing, no flash.
- `prefers-reduced-motion: reduce`: render nothing, set the session key.
- JS unavailable: React app never mounts; no overlay exists, page is not blocked.

**Behavior:** lock `document.body.style.overflow = 'hidden'` only while mounted; restore on cleanup. Overlay is `aria-hidden="true"` with no focusable elements, so screen readers and keyboards go straight to the skip link.

**Desktop/mobile:** identical; counter width fixed so it never reflows.

**A11y:** no time-limited interaction, no announcements, no focus trap. Total visible time ≤1.2s; exit ≤300ms.

---

## 2. Navbar — `src/components/Navbar.jsx`

**Layout:** fixed top, height 72px desktop / 64px <768px, `rgba(13,15,19,0.72)` + `backdrop-filter: blur(14px)`, 1px bottom `--line`. Left: initials `AA` in a 32px square with `--line` border, then `S. Abdul Ariff` in Sora 500 15px and mono `DEVOps / CLOUD` 10px. Right: seven anchors from `navSections`: Home, About, Skills, Projects, Experience, Education, Contact. Far right: small mono "Contact" CTA may be merged into the link list — do not add an eighth item.

**Behavior:** native anchor hrefs `#home` etc. with `scroll-behavior: smooth` and `scroll-margin-top: 96px` on targets. Active section via one IntersectionObserver (threshold ~0.35, rootMargin `-72px 0px -55% 0px`); active link gets `--ink` color, 2px `--accent` underline via `layoutId`, and `aria-current="location"`. No theme toggle (light theme removed).

**Mobile:** <768px hide the link row and show a 44×44 menu button (`aria-expanded`, `aria-controls`). Panel opens below navbar, full width, `--surface` glass, all 7 links stacked with 14px padding. Escape closes; focus returns to the toggle; click on a link closes; outside-click closes; `body` scroll lock while open. No nested dropdowns.

**Tablet:** 768–1099px use compact 11px links with 12px gaps; if they overflow, switch to the hamburger at <1100px rather than allowing horizontal scroll.

**A11y:** `<header>` + `<nav aria-label="Primary">`, skip link `<a href="#main" class="skip-link">Skip to content</a>` as first focusable node, visible focus ring, text labels always visible, no icon-only controls.

---

## 3. Scroll Progress — `src/components/ScrollProgress.jsx`

Fixed 2px rail at `top: 0`, `z-index: 45` (above sticky nav), `--accent` fill, `transform: scaleX(progress)` with `transform-origin: left`, `aria-hidden="true"`. Updates from scroll position / `requestAnimationFrame`, no layout reads on every frame beyond cached document height. Reduced motion: still reflects progress, transition removed. No percentage text.

---

## 4. Hero — `#home`, `src/sections/Hero.jsx`

**Layout:** `min-height: 100svh` (fallback `100vh`), container with 96px top allowance for navbar. Desktop ≥1024px: 7/5 grid — left text stack, right portrait. Tablet: single column, portrait 320px above text. Mobile <768px: portrait max 240px, centered, then status, name, headline, intro, CTAs.

**Portrait:** `/images/profile.png`, `object-fit: cover`, aspect-ratio 4/5, radius 4px, 1px `--line` border, `alt="S. Abdul Ariff"`, `loading="eager"`, `decoding="async"`. Small mono caption under it: `Pudukottai, Tamil Nadu, India`.

**Exact copy:**
- Status line (mono + small accent dot): `Open to DevOps / Cloud internship & placement opportunities`
- H1: `S. Abdul Ariff`
- Headline: `Aspiring DevOps Engineer | Cloud & Automation Enthusiast`
- Intro: `Computer Science and Engineering student focused on DevOps and cloud engineering, with hands-on project work across Linux, AWS, Docker, Kubernetes, Terraform, Git, CI/CD, networking, and containerized application deployment.`
- CTAs (in order): `Explore My Work` → `#projects` (primary), `Download Resume` → `/resume/S_Abdul_Ariff_Resume.docx` with `download="S_Abdul_Ariff_Resume.docx"`, `Let's Connect` → `#contact` (ghost).

**Interaction:** hero-only pointer halo on `(pointer: fine)`; no parallax on portrait. H1/headline/intro/CTA stagger 90ms with clip-path+translateY. Resume link is a real file href — never a placeholder or JS-generated blob.

**Desktop/mobile:** H1 wraps naturally at `overflow-wrap: anywhere`; headline pipe separator remains inline text on all widths. CTAs wrap to two rows below 480px, each ≥44px tall.

**A11y:** one `<h1>`, status dot paired with text (not color-only), buttons are real `<a>` elements, focus order = skip link → nav → content.

---

## 5. About — `#about`, `src/sections/About.jsx`

**Layout:** alternating `--bg-raised` wash. Two-column ≥900px: left `SectionHeading` with title `About` and a one-line support `Built on fundamentals, focused on production.` Right column holds the summary paragraph plus three `MetaRow`s. Single column below 900px.

**Exact copy:**
- Support line: `Built on fundamentals, focused on production.`
- Paragraph (verbatim, full): `Computer Science and Engineering student focused on DevOps and cloud engineering, with hands-on project work across Linux, AWS, Docker, Kubernetes, Terraform, Git, CI/CD, networking, and containerized application deployment. Building production-oriented projects around automated delivery, infrastructure as code, Kubernetes orchestration, observability, and GitOps. Seeking a DevOps/cloud engineering internship or placement opportunity.`
- MetaRow 1: label `Location` / value `Pudukottai, Tamil Nadu, India`
- MetaRow 2: label `Focus` / value `DevOps and cloud engineering`
- MetaRow 3: label `Seeking` / value `DevOps/cloud engineering internship or placement opportunity`

Do **not** render `profile.aboutIntroduction` — it is not one of the supplied verified facts.

**Interaction:** scroll reveal on paragraph and rows (stagger 70ms). No cards, no stat tiles.

**A11y:** `<h2 id="about-title">`, section `aria-labelledby`, paragraph max 65ch.

---

## 6. Technical Skills — `#skills`, `src/sections/Skills.jsx`

**Layout:** title `Technical Skills`, support `Tools I use, grouped by the job they do.` Then a two-column responsive list (`repeat(auto-fit, minmax(280px, 1fr))`) of five hairline-separated rows — **not** five identical cards. Each row: category name in Sora 600 18px, then tag chips.

**Exact groups and items (no proficiency levels, no bars, no percentages):**
- `Cloud & IaC`: AWS (EC2, S3, IAM, VPC) · Terraform
- `DevOps & CI/CD`: Git · GitHub · GitHub Actions · Jenkins · Argo CD · CI/CD Pipelines
- `Containers`: Docker · Kubernetes · HPA · Ingress · Load Balancing
- `Monitoring & Networking`: Prometheus · Grafana · Loki/ELK · TCP/IP · DNS · HTTP/HTTPS · SSH
- `Programming & Tools`: Python · Java · JavaScript · Bash · SQL · MySQL · PostgreSQL · REST APIs · Node.js · HTML/CSS · Linux · Ubuntu · Windows · VS Code · Postman

**Interaction:** tag hover/focus lightens border to `--accent-line`; no scale, no bounce. Tags are non-interactive `<span>`s (not links).

**Desktop/mobile:** two columns ≥768px, one below; tags wrap naturally with `row-gap: 8px`.

**A11y:** group names are `<h3>`; lists use `<ul>`/`<li>`; no color-only grouping.

---

## 7. Projects — `#projects`, `src/sections/Projects.jsx`

**Layout:** title `Projects`, support `Three builds across delivery, orchestration, and infrastructure.` Three stacked full-width panels separated by 1px `--line`, each 40/60 split: left `ProjectVisual`, right text. Reverse column order on alternate rows only at ≥1024px if it improves rhythm; never reverse reading order in DOM.

**Exact project copy:**
1. Title `CI/CD Pipeline for a Multi-Service Application`; category `Automation`; index `01`; description `Designed a CI/CD workflow to automatically build and test containerized services on every push. Implemented staging-to-production promotion to model a complete deployment lifecycle.`; tech `GitHub Actions, Docker, Git, CI/CD, Staging, Production`; link label `View on GitHub`.
2. Title `Kubernetes Cluster Deployment with Auto-Scaling`; category `Orchestration`; index `02`; description `Deployed a multi-container application to Kubernetes with service discovery and production-style workloads. Configured Horizontal Pod Autoscaler to scale workloads based on resource demand.`; tech `Kubernetes, Docker, AWS, HPA, Ingress, Load Balancing`; link label `View on GitHub`.
3. Title `Infrastructure as Code — Full AWS Cloud Environment`; category `Infrastructure`; index `03`; description `Provisioned a reproducible AWS environment using Terraform instead of manual console configuration. Structured infrastructure using reusable Terraform modules for networking, compute, database, and load balancing.`; tech `Terraform, AWS VPC, EC2, RDS, Load Balancer, IAM, Security Groups, S3`; link label `View on GitHub`.

All three GitHub links point to `https://github.com/Ariff2214`, `target="_blank"`, `rel="noopener noreferrer"`, with visible text label. No live demo buttons (`liveUrl` is null).

**Visual representation (no project images supplied):** build tasteful geometric CSS/SVG diagrams on `--surface`, straight lines only, mono node labels, one accent node each:
- `pipeline`: four nodes `PUSH → BUILD → TEST → DEPLOY` with a thin arrow rail.
- `kubernetes`: three small rectangles `POD` under an `HPA` label, connected to `INGRESS`.
- `terraform`: four blocks `NETWORK · COMPUTE · DATABASE · LOAD BALANCER` fed by one `Terraform` root.
No hand-drawn/sketchy paths, no gradients-as-content. If `project.image` is set in data, render `<img src={image} alt={title + ' diagram'}>` instead of the generated visual and ignore the diagram branch; this is the only image override hook needed.

**States:** default hairline border; hover/focus-within panel background `--surface` and diagram line color `--accent-line`; no whole-panel click target.

**Desktop/mobile:** two-column ≥900px, stacked below; visual height 260px desktop / 180px mobile. Long title wraps without overlap.

**A11y:** each project is an `<article>` with `<h3>`; diagram SVG is `aria-hidden="true"` because the same information is in the description; link has visible text (screen-reader suffix `opens in a new tab` via visually-hidden span is allowed).

---

## 8. Experience — `#experience`, `src/sections/Experience.jsx`

**Layout:** title `Experience`, support `Where I learned to ship and collaborate.` One entry presented as a single row: left role/company/period/location, right two bullet points and small skill tags.

**Exact copy:**
- Role `Full Stack Development Intern`; company `Alfido Tech`; period `Dec 2024 – Jan 2025`; location `Virtual`.
- Bullet 1 `Developed and maintained responsive web pages using HTML, CSS, JavaScript for client-facing interfaces.`
- Bullet 2 `Collaborated on user-friendly interfaces with focus on clean, accessible UI/UX design.`
- Tags: `HTML` · `CSS` · `JavaScript` · `Responsive UI`

**Interaction:** subtle scroll reveal; no hover card behavior. No other roles may be added.

**A11y:** `<h3>` for role, `<time>` for period where appropriate, `<ul>` for bullets.

---

## 9. Education — `#education`, `src/sections/Education.jsx`

**Layout:** title `Education`, support `Formal training in computer science and engineering.` Three stacked rows with degree left, school + period right; B.Tech row carries a mono `CGPA 9.1` chip.

**Exact copy:**
1. `B.Tech Computer Science Engineering` — `SRM Institute of Science and Technology, Tiruchirapalli` — `2024–2028` — `CGPA 9.1`
2. `HSC (Class 12)` — `Amala Annai Matric Hr. Sec. School, Pudukottai` — `2023–2024`
3. `SSLC (Class 10)` — `Amala Annai Matric Hr. Sec. School, Pudukottai` — `2021–2022`

**A11y:** `<h3>` per degree, hairline dividers, mono dates (no color-only emphasis).

---

## 10. Certifications & Achievements — `#certifications`, `src/sections/Certifications.jsx`

**Layout:** title `Certifications`, support `Continued learning, verified.` Three rows: title, issuer, location, date in mono. No badge graphics, no certificate images.

**Exact copy:**
1. `Getting Started With AI` — `IBM` — `Virtual` — `Mar 2026`
2. `Oracle Certified Foundation Associate` — `Oracle University` — `Virtual` — `Mar 2026`
3. `YUVA AI` — `TCS iON` — `Virtual` — `Dec 2025 – Mar 2026`

**A11y:** `<h3>` per certification; issuer/date as `<p>` with mono label.

---

## 11. My Journey — `#journey`, `src/sections/Journey.jsx`

**Layout:** title `My Journey`, support `Milestones from the resume, in order.` Single-column vertical timeline, chronological ascending. Desktop grid `[140px mono date | 24px rail+dot | content]`, mobile `[rail | content]` with date above content.

**Exact milestones (only these; no invented entries):**
- `2021 – 2022` — `SSLC` — `Amala Annai Matric Hr. Sec. School, Pudukottai`
- `2023 – 2024` — `HSC (Class 12)` — `Amala Annai Matric Hr. Sec. School, Pudukottai`
- `2024 – 2028` — `B.Tech, Computer Science Engineering` — `SRM Institute of Science and Technology, Tiruchirapalli · CGPA 9.1`
- `Dec 2024 – Jan 2025` — `Full Stack Development Intern` — `Alfido Tech`
- `2025` — `DevOps project work` — `CI/CD automation, Kubernetes auto-scaling, and Terraform on AWS`
- `Dec 2025 – Mar 2026` — `YUVA AI — TCS iON` — `AI training and certification`
- `Mar 2026` — `IBM & Oracle certifications` — `Getting Started With AI (IBM) and Oracle Certified Foundation Associate`

**Interaction:** rail draws on scroll via scaleY with `transform-origin: top`, dots fade in with 70ms stagger. Reduced motion: rail fully drawn, dots visible.

**A11y:** ordered list `<ol>`; dates readable by screen readers (not CSS-only); dot is decorative `aria-hidden`.

---

## 12. Contact — `#contact`, `src/sections/Contact.jsx`

**Layout:** title `Let's Connect`, support `Open to DevOps / Cloud internship and placement opportunities.` Two-column ≥900px: left direct channels, right form. Stacked below.

**Exact direct channels (real hrefs, visible text labels):**
- Email `abdulariff2214@gmail.com` → `mailto:abdulariff2214@gmail.com`
- LinkedIn `linkedin.com/in/abdul-ariff` → `https://linkedin.com/in/abdul-ariff`
- GitHub `github.com/Ariff2214` → `https://github.com/Ariff2214`
- Phone `6369869379` → `tel:+916369869379`

**Form:** fields `Name` (text, autocomplete `name`), `Email` (email, autocomplete `email`), `Message` (textarea, 5 rows). Submit label `Open email app`. Helper under form: `Submitting opens your email app with the message ready to send. No data is stored here.` No backend, no network request.

**Validation (client-side, on blur and submit):**
- Empty name → `Please enter your name (at least 2 characters).`
- Name <2 chars → same message.
- Empty email → `Enter a valid email address.`
- Malformed email → `Enter a valid email address.`
- Empty message → `Please write at least 10 characters.`
- Message <10 chars → same message.
On invalid submit: focus first invalid field, keep all values, show errors inline. On valid submit: build `mailto:abdulariff2214@gmail.com?subject=Portfolio%20enquiry%20%E2%80%94%20S.%20Abdul%20Ariff&body=...` with encoded name, email, message; navigate via `window.location.href` (or an anchor click) and show `aria-live` status `Your email app should open with the message ready to send. You can also email abdulariff2214@gmail.com directly.` Never claim the message was sent.

**States:** default, invalid, valid/ready, link-fallback always visible. Error text uses `--ink` with an accent marker icon (not color-only). No success "sent" state.

**A11y:** `<label for>` on every field, `aria-invalid`, `aria-describedby` pointing to error + helper ids, `role="alert"` on individual errors, `aria-live="polite"` on status, 44px min control height, focus visible, no placeholder-as-label.

---

## 13. Footer — `src/components/Footer.jsx`

**Layout:** 1px top `--line`, `padding-block: 32px`, three zones: left `S. Abdul Ariff` + `Aspiring DevOps Engineer`; center anchors `Home`, `Resume`, `LinkedIn`, `GitHub`; right `© 2026 S. Abdul Ariff`. Mono 11px, `--ink-3`. Stacked on mobile with 16px gaps.

**A11y:** `<footer>` landmark; links have visible text; `Home` returns to `#home`.

---

## 14. Document Head / SEO — `index.html`

- `<html lang="en">`, `<meta charset>`, viewport, `theme-color` `#08090B`.
- `<title>S. Abdul Ariff — Aspiring DevOps Engineer | Cloud & Automation Enthusiast</title>`
- Description: `S. Abdul Ariff — B.Tech CSE student focused on DevOps and cloud engineering. Projects in CI/CD, Kubernetes, and Terraform on AWS.`
- Open Graph: `og:type=profile`, `og:title` (same as title), `og:description` (same as description), `og:image=/images/profile.png`, `og:url` set to the deployed absolute URL at release time; Twitter `summary_large_image`.
- JSON-LD `Person` with `name`, `jobTitle: "Aspiring DevOps Engineer"`, `email`, `telephone: "+916369869379"`, `addressLocality: "Pudukottai"`, `sameAs: [LinkedIn, GitHub]`, `alumniOf: "SRM Institute of Science and Technology, Tiruchirapalli"`.
- Replace the existing Playfair/Manrope font link with the Sora + JetBrains Mono URL from `DESIGN.md`; add preconnect tags. No other head changes needed.

---

## Cross-Section Interaction Rules

- Section reveals: `translateY(16px) → 0` + `opacity 0 → 1`, 600ms `--ease-out`, stagger 70ms; applied only after JS mount and only when motion is allowed. Static content is the default.
- All in-page links use anchors, never `navigate()`; browser back/forward should not be hijacked.
- No fixed background grid, no grain filter, no scroll-jacking, no cursor replacement.
- Test at 360, 390, 768, 1024, 1440px and 200% zoom: no horizontal overflow, no overlap, all CTAs reachable.
