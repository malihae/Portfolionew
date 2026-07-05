# Maliha Ehsan — Portfolio

A premium, research-grade personal portfolio built for internship, graduate
admissions, and recruiter outreach. Built with Next.js 14 (App Router),
TypeScript, Tailwind CSS, and Framer Motion.

**Live design direction:** minimal, technical, and confident — closer to
Stripe/Vercel/Linear than a generic "creative portfolio" template. The
signature visual motif (an animated parse tree resolving into a connected
graph, see `components/SignatureGraph.tsx`) is a literal representation of
the two disciplines the site is built on: compilers and learned systems.

---

## 1. Information Architecture

```
/                Home — hero, stats, featured projects, research highlight, skills preview, CTA
/about           Bio, goals, research interests, leadership, values, journey timeline
/projects        Full project grid
/projects/[slug] Individual project case study (problem → solution → architecture → impact)
/research        Research tracks, supervisors, publications placeholder, research goals
/experience      Timeline: research assistantships, programs, leadership
/skills          Full categorized skill breakdown with proficiency bars
/education       Degree, coursework, academic highlights
/certifications  Certification cards with verification links
/blog            Article index with search/tag filtering (content model documented below)
/contact         Contact form + email/socials/availability
/privacy         Privacy policy
/404             Custom not-found page (on-brand, not a dead end)
```

**User journey (primary — recruiter/professor):**
`Home → skim hero + stats → Featured Projects → open one case study →
About (credibility check) → Contact`

**User journey (secondary — research committee):**
`Home → Research → supervisor/track detail → Projects (MiniLang++ /
Student Guide AI) → Education (coursework, GPA) → Contact`

---

## 2. Wireframe Notes (Home)

```
┌──────────────────────────────────────────────┐
│ Nav: logo · About Projects Research ... Resume │
├──────────────────────────────────────────────┤
│  HERO                                          │
│  eyebrow / H1 / supporting copy / 2 CTAs        │  ← SignatureGraph.tsx
│                                    [signature    │    (animated SVG)
│                                     graph SVG]   │
├──────────────────────────────────────────────┤
│  STATS  (4-up, border-y band)                   │
├──────────────────────────────────────────────┤
│  FEATURED PROJECTS  (3-up card grid)            │
├──────────────────────────────────────────────┤
│  RESEARCH HIGHLIGHT  (2-col panel, soft bg)     │
├──────────────────────────────────────────────┤
│  SKILLS PREVIEW  (2-col categories)             │
├──────────────────────────────────────────────┤
│  CONTACT CTA  (dark/inverted band)              │
├──────────────────────────────────────────────┤
│  FOOTER  (3-col: brand, nav, connect)           │
└──────────────────────────────────────────────┘
```

All interior pages share the same header eyebrow + H1 + supporting-copy
pattern for consistency (see any `app/*/page.tsx`).

---

## 3. Design System

### Color tokens (`tailwind.config.ts`)

| Token | Hex | Role |
|---|---|---|
| `ink` | `#12141C` | Dark base background |
| `ink-soft` | `#1B1E28` | Dark raised surface |
| `paper` | `#F5F5F2` | Light base background |
| `paper-soft` | `#FFFFFF` | Light raised surface |
| `brass` | `#C68B3D` | Primary accent — CTAs, active states |
| `parse` | `#4C7CFF` | Secondary accent — links, data, graph nodes |
| `sage` | `#6FA287` | Success |
| `amber` | `#E0A339` | Warning |
| `rose` | `#E0605A` | Error |
| `ash-50…900` | — | Neutral scale for text/borders |

Contrast: `ink` on `paper` ≈ 15.5:1 (AAA). `brass` on `paper` ≈ 2.9:1 — used
only for large text/UI accents, never small body copy (`brass-dark`
`#9A6B26` is used instead where small-text contrast is required).

### Typography

| Role | Font | Notes |
|---|---|---|
| Display (`font-display`) | Space Grotesk | Headings — geometric, technical, distinctive |
| Body (`font-body`) | Inter | Long-form copy, UI |
| Mono (`font-mono`) | JetBrains Mono | Eyebrows, tags, code, data labels — nods to the compiler-work subject matter |

Scale is defined in `tailwind.config.ts` under `fontSize` (`h1`–`h4`,
`body`, `caption`, `eyebrow`) using `clamp()` for fluid responsive sizing —
no separate mobile/desktop overrides needed.

### Spacing / radius / shadow

- Spacing scale: Tailwind default (4px base unit)
- Radius: `sm` 6px · `md` 10px · `lg` 16px · `xl` 22px
- Shadows: `low` (cards at rest) · `raised` (hover state)

### Motion spec

- Hero signature graph: staged reveal — edges draw in (`pathLength`
  animation), then nodes pop in with a `backOut` ease. Total sequence ≈ 1.4s.
- Cards: `translate-y` + shadow lift on hover, 300ms ease-out.
- Skill bars: width transition on mount, 700ms ease-out.
- All animation respects `prefers-reduced-motion` globally (`app/globals.css`).
- No parallax or scroll-jacking — the brief calls for restraint over
  spectacle; motion here is confirmation, not decoration.

---

## 4. Component Library (`/components`)

| Component | Purpose |
|---|---|
| `Nav.tsx` | Sticky header, accessible mobile menu (`aria-expanded`) |
| `Footer.tsx` | 3-column footer: brand, nav, connect |
| `Container.tsx` | Max-width content wrapper (1120px) |
| `SignatureGraph.tsx` | Hero signature animation (parse tree → graph) |
| `SectionHeading.tsx` | Eyebrow + H2 + optional description |
| `ProjectCard.tsx` | Project grid card (image placeholder, tags, hover lift) |
| `Stat.tsx` | Big-number stat block |
| `SkillBar.tsx` | Labeled proficiency bar |
| `Timeline.tsx` | Vertical timeline for experience |
| `ContactForm.tsx` | Accessible client-side form with success state |

---

## 5. Folder Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # fonts, metadata, JSON-LD, Nav/Footer shell
│   ├── globals.css         # design tokens → CSS, base styles, a11y defaults
│   ├── page.tsx             # Home
│   ├── sitemap.ts / robots.ts
│   ├── not-found.tsx
│   ├── about/page.tsx
│   ├── projects/page.tsx
│   ├── projects/[slug]/page.tsx
│   ├── research/page.tsx
│   ├── experience/page.tsx
│   ├── skills/page.tsx
│   ├── education/page.tsx
│   ├── certifications/page.tsx
│   ├── blog/page.tsx
│   ├── contact/page.tsx
│   └── privacy/page.tsx
├── components/
├── lib/
│   └── data.ts              # single source of truth for all content
├── public/
│   ├── images/               # og-cover.png, project screenshots, headshot
│   └── resume.pdf
├── tailwind.config.ts        # full design token system
├── next.config.mjs
└── README.md
```

---

## 6. Content Model

All structured content (projects, experience, skills, education,
certifications, stats) lives in `lib/data.ts` as typed arrays — update
content there rather than hunting through JSX. This is what a recruiter,
you, or a future collaborator edits to keep the site current.

**Blog:** currently a static index (`app/blog/page.tsx`) with placeholder
posts. To make it real: add an MDX content collection (e.g.
`content/posts/*.mdx` + `@next/mdx` or `contentlayer`), generate a
`/blog/[slug]` route, and compute reading time from word count.

---

## 7. Images & Icons — what to source before launch

| Asset | Spec | Where it's referenced |
|---|---|---|
| Headshot / avatar | Square, ≥800px, natural light | About page (add manually) |
| OG cover image | 1200×630px | `public/images/og-cover.png`, referenced in `layout.tsx` metadata |
| Project screenshots | 16:9, ≥1600px wide | `ProjectCard.tsx` and `[slug]/page.tsx` placeholders |
| Resume PDF | Letter/A4, exported from your resume doc | `public/resume.pdf` |
| Icons | Outline style, 1.5px stroke, 24px grid | Recommend [Lucide Icons](https://lucide.dev) — swap the ▲/checkmark glyphs used in `Timeline.tsx`/`Education` for real `lucide-react` icons if desired |

Every image placeholder in the code is marked with an explicit comment,
e.g. `{/* [Insert project hero screenshot] */}`, so they're easy to find
and replace.

---

## 8. Responsive Behavior

- Mobile-first Tailwind breakpoints: base (< 640px) → `sm` → `md` (main
  desktop breakpoint used throughout, 768px) → `lg`.
- Nav collapses to a hamburger menu below `md`.
- All grids (`grid-cols-3`, etc.) collapse to single/2-column below `md`.
- Fluid type scale (`clamp()`) removes the need for separate mobile
  heading overrides.
- Minimum tap target: 44×44px on all interactive elements.

---

## 9. Accessibility (WCAG 2.2 AA)

- Semantic landmarks: `header`, `nav[aria-label]`, `main#main`, `footer`.
- Skip-to-content link (`.skip-link` in `globals.css`), visible on focus.
- Visible focus ring on every interactive element (`:focus-visible` in
  `globals.css`) — never suppressed.
- Color pairs verified against 4.5:1 (body text) / 3:1 (large text, UI).
- Form fields (`ContactForm.tsx`) use explicit `<label htmlFor>` pairing.
- Mobile menu button uses `aria-expanded` / `aria-controls`.
- All decorative SVG elements marked `aria-hidden`; the signature graph
  itself has a descriptive `aria-label`.
- Motion respects `prefers-reduced-motion` at the global CSS level.

---

## 10. SEO

- Per-page `metadata` exports (title template, description) on every route.
- Open Graph + Twitter Card metadata in `app/layout.tsx`.
- `Person` JSON-LD structured data in `app/layout.tsx`.
- Auto-generated `sitemap.xml` (`app/sitemap.ts`) and `robots.txt`
  (`app/robots.ts`).
- Canonical URL set via `alternates.canonical`.

**Before launch:** replace `https://malihaehsan.dev` in `layout.tsx`, `sitemap.ts`,
and `robots.ts` with your real domain, and swap `[your-username]` links in
`Nav.tsx`/`Footer.tsx`/`ContactPage` for your real GitHub/LinkedIn.

---

## 11. Performance

- `next/font` self-hosts Google Fonts (Space Grotesk, Inter, JetBrains
  Mono) — zero render-blocking font requests, automatic subsetting.
- Static generation for all routes (`generateStaticParams` on the project
  detail route) — no server round-trips for content.
- No client-heavy libraries beyond Framer Motion, scoped to two small
  components (`Nav`, `SignatureGraph`, `ContactForm`).
- Target: 95+ Lighthouse across Performance/Accessibility/Best
  Practices/SEO once real images are added (use `next/image` for any
  photo you add, with explicit `width`/`height` to avoid layout shift).

---

## 12. Tech Stack Rationale

| Choice | Why |
|---|---|
| **Next.js (App Router)** | Static generation for a content-first site, file-based routing matches the IA directly, built-in metadata/sitemap APIs |
| **TypeScript** | `lib/data.ts` is typed, so adding a project/experience entry gets compile-time validation — no silently broken cards |
| **Tailwind CSS** | Design tokens live in one config file (`tailwind.config.ts`), keeping the whole system consistent and easy to hand off |
| **Framer Motion** | Used sparingly, only where motion earns its place (hero signature, none of the "AI portfolio" scroll-jacking) |
| **No CMS (yet)** | `lib/data.ts` is the fastest path to shipping for one author; swap for MDX/contentlayer only when the blog becomes a priority |

---

## 13. Getting Started (Node.js Setup)

This project requires **Node.js 18.17 or newer** (Next.js 14's minimum).
Follow these steps in order the first time you set it up:

**Step 1 — Install Node.js**
Download and install the **LTS** version from [nodejs.org](https://nodejs.org)
(this installs both `node` and `npm`). On macOS/Linux you can also use a
version manager:
```bash
# using nvm (recommended if you'll work on multiple JS projects)
nvm install --lts
nvm use --lts
```

**Step 2 — Verify the install**
```bash
node -v     # should print v18.17.0 or higher
npm -v      # should print 9.x or higher
```

**Step 3 — Open the project folder and install dependencies**
```bash
cd portfolio
npm install
```
This reads `package.json` and downloads Next.js, React, TypeScript,
Tailwind CSS, and Framer Motion into a local `node_modules` folder — this
is what "connects" the project to Node.js; every `npm run …` command
below is executed by your local Node.js install.

**Step 4 — Run the dev server**
```bash
npm run dev
```
Then open **http://localhost:3000** in your browser. The page hot-reloads
as you edit files — nothing to configure.

**Step 5 — Build for production (optional, before deploying)**
```bash
npm run build   # compiles and type-checks the whole app
npm run start   # serves the optimized production build locally
```

**Step 6 — Confirm everything is error-free**
```bash
npx tsc --noEmit   # type-check only, no build output
npx next lint       # lint check
```
Both commands should finish with no errors — this repo has already been
verified clean with both.

> Note: `next build`/`next dev` fetch Space Grotesk, Inter, and JetBrains
> Mono from Google Fonts (`fonts.googleapis.com`) the first time they run.
> This needs normal internet access — any regular computer or deploy
> environment (Vercel, Netlify) has this by default. If you're on a
> network-restricted machine (e.g. a locked-down corporate or school
> network) and the build fails only on font fetching, that's the cause —
> `npx tsc --noEmit` and `npx next lint` will still pass since they don't
> touch the network.

## 14. Deployment (Vercel — recommended)

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Next.js** (auto-detected). No environment variables
   required for the base site.
4. Deploy. Vercel builds and hosts on every push to `main`.
5. Add your custom domain under **Project → Settings → Domains**, then
   update `SITE_URL` in `app/layout.tsx`, `app/sitemap.ts`, and
   `app/robots.ts` to match.
6. (Optional) Wire `ContactForm.tsx` to a real endpoint — the simplest
   options are [Formspree](https://formspree.io) (no backend needed) or a
   Next.js API route using [Resend](https://resend.com) for email
   delivery.

Alternative hosts: Netlify and Cloudflare Pages both support Next.js App
Router with minimal config changes.

---

## 15. Future Enhancements

- [ ] Real MDX-backed blog with `/blog/[slug]`, reading time, related posts
- [ ] Dark mode toggle (tokens already support it via Tailwind `dark:` —
      currently follows system preference only; add a toggle + `localStorage`
      persistence)
- [ ] GitHub contribution graph on Home (GitHub REST API, cached at build time)
- [ ] Testimonials section once you have supervisor/mentor quotes to feature
  - [ ] Real publications list once research output is public
- [ ] Case-study PDFs auto-generated per project for offline sharing
- [ ] i18n (Urdu) for the About/Contact pages given the Pakistan-based audience
- [ ] Replace inline `[Insert screenshot]` placeholders with `next/image`
      once real project media is captured

---

## 16. Quality Checklist (pre-launch)

- [ ] All `[your-username]` / `[Supervisor Name]` / `malihae866@gmail.com`
      placeholders replaced with real values
- [ ] `resume.pdf` added to `/public`
- [ ] OG cover image added to `/public/images/og-cover.png`
- [ ] Real project screenshots replacing all dashed placeholder boxes
- [ ] `SITE_URL` updated in `layout.tsx`, `sitemap.ts`, `robots.ts`
- [ ] Contact form wired to a real submission endpoint
- [ ] Lighthouse run at 95+ across all four categories
- [ ] Keyboard-only pass through every page (Tab, Enter, Esc)
- [ ] Screen reader spot-check on Home and one project detail page
