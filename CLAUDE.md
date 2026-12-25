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
- `#F4F4F4` — page background (Work slides have their own colors)
- `#F4F4F1` — logo mark fill (off-white)
- `#EDEAE3` — cream text on Work's dark Shopify slide
- `#333333` — primary text
- `#EBEBEB` — window frame and header divider
- `#000000` — logo and nav text
- `#1C1C1C` — contact overlay
- `#ffffff` — active nav pill, contact overlay text
- `#9B9690` — muted/placeholder text

### Typography
- **DM Sans** — headlines and body (weights: 300, 400, 500)
- **DM Mono** — nav labels and form labels (weights: 400, 500)

### Headlines
- Home: `font-size: min(8.33vw, (100vh - 250px) / 5)` on desktop (120px at 1440×850), `font-weight: 300`, `line-height: 1`, `font-variation-settings: 'opsz' 14`

### Frame & Header (same on every page)
- Frame: 4px `#EBEBEB` edge around the window, 4px inner corner radius (`.frame`)
- Header: 60px logo, 16px greeting, nav on the right; `top: 54px`, left edge up to 111px, right up to 103px
- Divider: 2px line under the header (`.header::after`), starts at the greeting and runs off the right edge
- `--text-left` is the shared left edge for greeting, divider and page content; `--header-height` is where content can start
- Nav: HEY / WORK / INFO / CONTACT, DM Mono 16px uppercase, `letter-spacing: 0.08em`; current page is a white pill with a soft shadow (`.active`), hover is a faint pill
- On dark backgrounds (Work's Shopify slide via `body.dark-nav`, Contact via `body.open`) logo, text and divider turn light

---

## Key Interactions & Animations

### Home — Headline (index.html)
"The world will / always need / clarity & craft. / That’s why I / still design." is live text in DM Sans Light with fixed line breaks. It fades in once fonts load (2-second fallback).

### Scroll Between Pages (scroll-nav.js)
- Order: Home → Work → Info → Contact; scrolling up reverses it. Order lives in the `PAGES` array
- Work scrolls through its slides first; scrolling up from Info lands on Work's last slide
- One gesture = one page: a scroll only changes page if it began at the page's edge (guards against trackpad momentum)
- Pages slide vertically via cross-page view transitions; browsers without support just load the page. Contact keeps its own overlay entrance
- Header and frame stay put during the slide; the white pill glides to the new page's link
- Works with wheel, trackpad and touch swipes. Contact won't navigate away while a message is typed

### Contact Page Overlay
- Dark overlay (`#1C1C1C`) slides in from left: `translateX(-100% → 0)` via `cubic-bezier(0.25, 1, 0.5, 1)` over 0.7s
- Triggered 80ms after DOMContentLoaded
- Logo inverts (circle → white, mark → dark) via CSS transition on `body.open`
- "Drop me a line." headline fades in at 0.4s delay
- Contact bar fades in at 0.5s delay
- Form submits via `mailto:jonlopkin@gmail.com` with message pre-filled in body
- Leave through the nav (HEY goes home); there is no ✕ button

---

## Layout Conventions

- `overflow: hidden` on body — everything fits within the viewport (Info scrolls only if the window is too short); scrolling moves between pages (see Scroll Between Pages)
- Header is `position: fixed`, except on Info where it scrolls with the page
- Page content starts at `--text-left` and below `--header-height`
- `100dvh` used for iOS Safari dynamic viewport (address bar doesn't clip content)

### Mobile Breakpoints
- `≤ 768px`: nav moves to its own row under the logo and greeting, logo shrinks to 48px, page content starts at 24px, home headline uses `min(11.5vw, (100vh - 200px) / 5)`
- `≤ 480px`: tighter nav spacing, 12px nav text

---

## Assets

- `JL logo.svg` — custom JL monogram; black circle, off-white paths. Inline SVG used in all pages for color-transition support.
- `H1-cometogether.svg` — reference/export for the previous home headline.

---

## Technical Decisions

- **No build tools** — edit HTML files directly, open in browser to preview
- **CSS inline per page** — no shared stylesheet; the only shared file is `scroll-nav.js`, loaded in each page's `<head>`
- **`mailto:` for contact** — no backend needed; opens the user's email client with message pre-filled

---

## What's Next

- Build out `work.html` with actual case studies / project showcases
- Build out `info.html` with bio and background
- Consider deploying via GitHub Pages (repo is already set up)
