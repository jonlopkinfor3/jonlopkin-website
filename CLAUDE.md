# jonlopkin-website

Personal portfolio site for Jon Lopkin. Vanilla HTML/CSS/JS — no frameworks, no build tools. Google Fonts is the only outside request; the metal and wave effects are local files (`metal.js`, `waves.js`).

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
| `work.html` | Portfolio: one slide per company | Designed; some copy and all images are placeholders |
| `info.html` | Bio / background | Placeholder |
| `contact.html` | Contact form | Complete |

---

## Design System

### Colors
- `#EBEBEB` — page background on Home and Info
- `#F4F4F4` — inner panel (white on Find & Form)
- `#F4F4F1` — logo mark fill (off-white)
- Work backgrounds: Shopify `#0E1F20`, Tripadvisor `#34E0A1`, Jibo `#00D1EB`, Raizlabs `#BBD1CB`, Find & Form `#FFDD00`
- `#333333` — primary text
- `#000000` — logo and nav text
- `#1C1C1C` — Contact background and form bar
- `#ffffff` — active nav pill, header text on dark backgrounds
- `#9B9690` — muted/placeholder text

### Typography
- **DM Sans** — headlines and body (weights: 300, 400, 500)
- **DM Mono** — nav labels and form labels (weights: 400, 500)

### Headlines
- Home: `font-size: min(8.33vw, (100vh - 250px) / 5)` on desktop (120px at 1440×850), `font-weight: 300`, `line-height: 1`, `font-variation-settings: 'opsz' 14`

### Panel & Header (same on every page)
- Panel (`.panel`): the inner frame that holds the content. 111px side margins, top at 172px, 24px top corners, soft shadow, runs off the bottom of the window
- Header: sits above the panel on the background color. 60px logo, 16px greeting, nav on the right; `top: 54px`, left edge up to 111px, right up to 103px
- `--panel-top` and `--panel-side` place the panel; `--text-left` is the shared left edge for greeting and page content
- Nav: HEY / INFO / WORK / CONTACT, DM Mono 16px uppercase, `letter-spacing: 0.08em`; current page is a white pill with a soft shadow (`.active`), hover is a faint pill; an 8px gap (4px on phones) keeps the two from touching
- On dark backgrounds (Work's Shopify slide and Contact, via `body.dark`) logo and text turn light

---

## Key Interactions & Animations

### Home — Headline (index.html)
"The world will / always need / clarity & craft. / That’s why I / still design." is live text in DM Sans Light with fixed line breaks. It fades in once fonts load (2-second fallback).

### Liquid Metal (metal.js)
- Flowing chrome inside the home headline's letters. Home headline only, not the nav buttons
- The real `metal-fx` 2.0.11 engine (https://libraries.dev/metal, MIT) bundled without React. `metal.js` is minified: don't hand-edit it, except `strength:.45` (how strongly metal covers the headline) which is safe to change
- Headline strength is 0.45, below the library's 0.62, so the palest metal keeps roughly 3:1 contrast on `#F4F4F4`
- The headline is still live text underneath; new copy or line breaks (`<br>`) are picked up automatically. Plain text only, no nested tags
- Reduced motion shows one still frame; without WebGL2 the plain text shows
- The headline uses its own cut, `DM Sans Headline` (DM Sans Light without the `opsz` axis, declared in `index.html`), so the metal's letters match the text exactly
- The metal rests while another page is showing

### Work Slides (work.html)
- Five full-window slides: Shopify, Tripadvisor, Jibo, Raizlabs, Find & Form. Each has its own background color, header (circle, dates, company name) and panel
- The circle is a placeholder for a company logo
- Dots on the right show the current slide and jump to a slide when clicked (black on Find & Form, white elsewhere)
- Images live in `work-images/` and are placed with `--x`, `--y`, `--w` (and `--r` corner radius) in the 1440×850 mockup's pixels, measured from the panel's top left; they scale with the window. `--m` is the width in % on small screens
- At `≤ 900px` the text stacks above the images
- To swap an image, replace the file or change its `src`. All but the Tripadvisor ones are 1× crops of the mockups, so they look soft on sharp screens

### Changing Pages (scroll-nav.js + waves.js)
- Scroll, swipe, arrow keys, nav links, slide dots and Back/Forward all use the same transition
- Order: Home → Info → Work's five slides → Contact; lives in `PAGES`. Keep it the same as the nav. Scrolling up reverses it
- The background colors fade into each other (1s) while a distortion wave carries the panel's content across. Header and nav are never distorted: the header text crossfades and the white pill glides to the new link
- The wave rises from the bottom going forward, comes down from the top going back, and leaves from the pressed link on nav clicks
- Speed and color: `WAVE` and `PALETTE` at the top of `scroll-nav.js`
- `waves.js` is the real `distortion-waves` 0.1.0 engine (https://libraries.dev/waves, MIT) bundled without React; minified, don't hand-edit
- How it works: no reload. The script fetches the other pages in the background and adds their `.view`, `.lead` (header text) and page styles to the current page, then updates the URL. Every HTML file still works on its own
- A view declares itself: `data-view` (name), `data-bg` (background color), `data-theme="dark"` (light header). Its header text is the `.lead` with a matching `data-for`
- One gesture = one page; leftover trackpad momentum is ignored. Views taller than the panel scroll first. Contact won't scroll away while a message is typed
- Reduced motion, no WebGL2, or slow pictures: a simple crossfade. Opened as a file (not from a server): links load pages normally and scrolling loads the next file

### Contact Page
- Dark background (`#1C1C1C`), light panel, "Drop me a line." and the message bar along the panel's bottom
- Form submits via `mailto:jonlopkin@gmail.com` with message pre-filled in body
- Leave through the nav (HEY goes home); there is no ✕ button

---

## Layout Conventions

- `overflow: hidden` on body — everything fits within the viewport (a view scrolls inside the panel only if it's too tall for it); scrolling moves between pages (see Changing Pages)
- Header is `position: fixed` on every page
- Page content sits inside the panel and starts at `--text-left`
- `100dvh` used for iOS Safari dynamic viewport (address bar doesn't clip content)

### Mobile Breakpoints
- `≤ 768px`: nav moves to its own row under the logo and greeting, logo shrinks to 48px, panel has 16px margins and starts at 142px, home headline uses `min(11.5vw, (100vh - 200px) / 5)`
- `≤ 480px`: tighter nav spacing, 12px nav text

---

## Assets

- `JL logo.svg` — custom JL monogram; black circle, off-white paths. Inline SVG used in all pages for color-transition support.
- `H1-cometogether.svg` — reference/export for the previous home headline.

---

## Technical Decisions

- **No build tools** — edit HTML files directly, open in browser to preview
- **CSS inline per page** — each page has a `<style data-shared>` block (header, panel, transitions) that must stay identical in all four files, then its own `<style>`. Shared scripts: `scroll-nav.js` in each `<head>`, `waves.js` (loaded by it when idle), `metal.js` (home)
- **`mailto:` for contact** — no backend needed; opens the user's email client with message pre-filled

---

## What's Next

- Replace Work's placeholder copy, images and company marks
- Build out `info.html` with bio and background
- Consider deploying via GitHub Pages (repo is already set up)
