# jonlopkin-website

Personal portfolio site for Jon Lopkin. Vanilla HTML/CSS/JS — no frameworks, no build tools, no dependencies beyond Google Fonts.

---

## Site Goals

- Establish a personal web presence that feels crafted and distinctive, not templated
- Communicate Jon's identity: someone who takes things from 0 → 1, turns chaos into direction, complexity into simplicity
- Provide a place to showcase work (in progress), share background info, and make contact easy
- Keep the experience fast, minimal, and memorable

---

## Pages

| File | Purpose | Status |
|---|---|---|
| `index.html` | Home / landing | Complete |
| `work.html` | Portfolio / case studies | Placeholder |
| `info.html` | Bio / background | Placeholder |
| `contact.html` | Contact overlay | Complete |

---

## Design System

### Colors
- `#EDEAE3` — background (warm cream)
- `#2B2B2B` — primary text
- `#1C1C1C` — nav/borders/contact overlay
- `#ffffff` — nav button fill, contact overlay text
- `#9B9690` — muted/placeholder text
- `#F4F4F1` — logo mark fill (off-white)

### Typography
- **DM Sans** — headlines and body (weights: 300, 400, 500)
- **DM Mono** — nav labels and form labels (weights: 400, 500)

### Headlines
- `font-size: clamp(58px, 7.65vw, 117px)` on desktop
- `font-weight: 400`, `line-height: 0.9`, `letter-spacing: -0.02em`

### Nav Buttons
- Fixed to viewport corners: WORK (top-right), INFO (bottom-right), CONTACT (bottom-left)
- `font-family: DM Mono`, uppercase, `font-size: 18px`, `letter-spacing: 0.02em`
- `border: 4px solid #1C1C1C`, white fill at rest → inverts on hover
- Active page: filled dark (`.active` class)
- CONTACT is vertical (`writing-mode: vertical-rl`), rotates 180° → 270° on click with spring easing

---

## Key Interactions & Animations

### Home — Particle Convergence (index.html)
The headline "I make things / come together" is rendered as a Canvas particle animation:
1. Wait for `document.fonts.ready` (ensures correct glyph shapes from DM Sans)
2. Draw the h1 text to an offscreen canvas, sample filled pixels every 4px
3. Spawn particles at random positions, lerp each toward its target pixel (speed: 0.03–0.05)
4. Once average distance per particle < 0.5px, freeze and trigger UI fade-in
5. A 10-second global fallback calls `revealUI()` in case the canvas fails
6. On resize: instantly snap to frozen state at new dimensions (no re-animation)

Two canvas layers:
- `#bg-canvas` (z-index 0) — 200 ambient drifting dots, wrap at edges, always running
- `#headline-canvas` (z-index 5) — particle convergence, then frozen dot-grid text

Right-alignment: line 1 ("I make things") is indented so its right edge matches line 2 ("come together"), calculated via `measureText`.

### Home — Tagline Typewriter
"From [phrase]" cycles through these phrases via type/erase loop (45ms type, 25ms erase):
- `complexity → simplicity`
- `chaos → direction`
- `silos → alignment`
- `vision → execution`
- `friction → flow`
- `concept → shipped`
- `debate → decision`
- `scattered → focused`

Starts erasing "0 → 1" after UI fade-in, then cycles randomly (no immediate repeat).

### Contact Page Overlay
- Dark overlay (`#1C1C1C`) slides in from left: `translateX(-100% → 0)` via `cubic-bezier(0.25, 1, 0.5, 1)` over 0.7s
- Triggered 80ms after DOMContentLoaded
- Logo inverts (circle → white, mark → dark) via CSS transition on `body.open`
- "Drop me a line." headline fades in at 0.4s delay
- Contact bar fades in at 0.5s delay
- Form submits via `mailto:jonlopkin@gmail.com` with message pre-filled in body
- ✕ button top-right returns to `index.html`

### CONTACT Button Spring
`cubic-bezier(0.34, 1.56, 0.64, 1)` — bounces slightly past 270° then settles. Navigation fires after 600ms to let the animation play.

---

## Layout Conventions

- `overflow: hidden` on body — everything fits within the viewport, no scrolling
- All chrome (header, nav) is `position: fixed`
- Main content area uses padding-based positioning (`padding-left: 33vw; padding-top: 30vh` on home)
- Header: logo + greeting fixed `top: 72px; left: 100px` on desktop
- `100dvh` used for iOS Safari dynamic viewport (address bar doesn't clip content)

### Mobile Breakpoints
- `≤ 768px`: header moves to `top: 24px; left: 24px`, logo shrinks to 48px, headline uses `clamp(28px, 7.5vw, 130px)`, nav buttons use `border-width: 2px`
- `≤ 480px`: further reduction — logo 40px, smaller font/padding throughout

---

## Assets

- `JL logo.svg` — custom JL monogram; black circle, off-white paths. Inline SVG used in all pages for color-transition support.
- `H1-cometogether.svg` — reference/export for the headline text shape.

---

## Technical Decisions

- **No build tools** — edit HTML files directly, open in browser to preview
- **CSS inline per page** — no shared stylesheet; each page is self-contained
- **Canvas for headline** — avoids layout/font-render dependencies; reads font metrics live from the DOM so it always matches CSS exactly
- **`mailto:` for contact** — no backend needed; opens the user's email client with message pre-filled
- **Resize debounce** — 150ms delay before recalculating canvas on window resize

---

## What's Next

- Build out `work.html` with actual case studies / project showcases
- Build out `info.html` with bio and background
- Consider deploying via GitHub Pages (repo is already set up)
- Potentially add page-transition animations between routes
