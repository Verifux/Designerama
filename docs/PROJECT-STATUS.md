# Project status

_Last updated: 2026-12-03, real Verifux audit run (69/100), AIX fixes and accent-contrast fix applied_

## Current state (2026-12-03)

- **Live at designerama.co.za on xneelo.** Deploy with `./scripts/deploy.sh --go`
  (dry run without `--go`); git push alone does not publish. Last deploy
  followed commit `0a0d7ba`. The audit/AIX/contrast work below is committed to
  git but not yet deployed to xneelo as of this entry.
- **Fonts:** Designerama and Portfolio now share one type system, Plus Jakarta
  Sans (display) and IBM Plex Sans (body). Big Shoulders Display and Hanken
  Grotesk are fully removed, not just unused, the `next/font` loads and the
  CSS overrides that referenced them are gone. No mono face anywhere. See
  Phase 7 below and `docs/DECISIONS.md` for why this reverses the 19 Nov call.
- **Agent-readiness:** `llms.txt`, `llms-full.txt`, `agents.md`, `robots.txt`,
  `/privacy`, Service, FAQPage and HowTo JSON-LD on `/services`, and now also
  Service + FAQPage JSON-LD plus a visible FAQ section on the homepage
  (`/`, see below).
- **Real Verifux audit run, 2026-12-03**: score 69/100, 0 critical / 15 major
  / 21 minor across 54 checkpoints, real paid run (not the free snapshot),
  ~$0.70-0.90 real Anthropic API cost. Found this run has a real false-positive
  rate (confirmed against live source, not assumed), so only
  independently-verified findings were acted on: homepage FAQ + Service/FAQPage
  JSON-LD added (was missing), hamburger-menu focus indicator added (was
  missing), and a WCAG AA contrast fix for small accent-red text on the dark
  theme (new `--accent-text` token, `--accent` itself untouched). Full
  reasoning, what was fixed vs. left as a decision vs. traced to engine bugs,
  in `docs/DECISIONS.md`. Two engine-side false positives flagged for Veo,
  `docs/BOARD.md` DR-14. Whether to expose an agent-callable contact tool is
  an open product decision, `DR-13`.
- **Open items:** tracked as real tickets now, see **`docs/BOARD.md`** (DR-1
  through DR-15), not duplicated here. Hero overclaims were left as is on
  Kishan's instruction.
- **Mark checks everything, always**, as of 2026-12-03, a standing
  instruction, not only when a claim is disputed. See `feedback_mark_checks_everything_always.md`.
- **Use the cheapest appropriate model for the work**, as of 2026-12-03, a
  standing instruction covering both Deo's own reasoning and any subagent
  spawned. See `feedback_use_cheapest_appropriate_model.md`.

## Strategic repositioning (in progress)

Designerama is mid-repositioning from a portfolio site into an AI-native
product diagnosis consultancy, with "diagnosis before design" as the
organising principle of the whole business, not just a homepage tagline.
The full strategy document (current-state assessment, strategic risks,
brand positioning, information architecture, copy strategy, 3-year business
strategy, and a phased roadmap) lives at
`~/.claude/plans/https-github-com-verifux-designerama-git-snazzy-origami.md`.

- **Phase 1 (messaging, positioning, copy, navigation, homepage): done**,
  2026-07-29. See `DECISIONS.md` for the full reasoning. Covered: the
  "What we diagnose" section rewritten to lead with consequence before
  taxonomy, "Why diagnosis matters" repurposed into a forward bridge with a
  real CTA, homepage section numbering fixed to run 01 to 06 sequentially,
  footer copyright year fixed and made self-correcting, a dead anchor fixed
  on Portfolio's "Approach" nav link, and nav/footer internal links made
  path-absolute (`/#work` not `#work`) as prep for the next phase.
- **Phase 2 (portfolio, case studies, trust, services): mostly done**,
  2026-07-29. Shipped: `/services` (five transformation-framed tiers, no
  pricing yet), an internal Verifux explainer at `/why-verifux` (not
  `/verifux`, see DECISIONS.md for the deploy-collision reasoning) with the
  framework facts single-sourced from `lib/content/verifux.ts`, the
  homepage Diagnose section trimmed to a teaser linking there, optional
  additive depth fields on `CaseStudyData`, and the Standard Bank / Telkom
  trust-strip logos removed (Kishan's explicit call). **Still open**: real
  depth content (constraints, alternatives considered, research method,
  lessons learned) for the SuperSport case study, waiting on Kishan to
  walk through the real detail, nothing invented in the meantime.
- **Phase 3 (AIX self-application + a11y): done**, 2026-07-29. Reframed
  from the plan's original "motion, design system, performance, SEO,
  accessibility" scope, which was too broad, to a narrower and more
  ownable "apply Verifux's own AIX pillar to Designerama's own site."
  Shipped: `public/llms.txt`, site-wide JSON-LD (Organization + Person +
  WebSite), Open Graph + Twitter + canonical URLs on every main route,
  `Accordion` `aria-controls` + `role=region` improvements. Deliberately
  skipped generic motion/design-system polish, no defects were observed
  and open-ended polish invites scope creep.
- **Phase 4 (Insights): built and reverted the same day**, 2026-07-29.
  Nine real Verifux teardowns were fully shipped at `/insights` +
  `/insights/[slug]`, then reverted after Kishan reviewed and decided
  the content belongs on the Verifux marketing site rather than on the
  Designerama consultancy site (positioning drift risk). Content
  preserved at
  `~/.claude/projects/-Users-kishanrama-Documents-Designerama/parked-work/insights-for-verifux-website/`
  for later re-templating on the Verifux side. **Phase 4 is closed for
  Designerama.** The newsletter, courses, community, templates, and
  Verifux-expansion sub-items from the plan were deliberately not
  built either, all deferred per Risk 2 of the plan or blocked on real
  usage data.
- **Phase 5 (MCP/CLI proof, AI Product Strategy productised, Verifux craft
  strip): done**, 2026-11-20. A copy and marketing-strategy review (with
  Sally's Verifux GTM craft doctrine brought in, not Sally herself, see
  memory `reference_agency_structure.md`) found that Designerama's own site
  never mentioned the real, shipped, open-source tooling behind Verifux
  (`@verifux/mcp`, listed on the official MCP registry, and the
  `@verifux/cli-pro` agent-actionability CI gate). Added as evidence to
  `lib/content/verifux.ts`'s method section and productised as an explicit
  deliverable in the AI Product Strategy tier (`lib/content/services.ts`).
  Also added a new `VerifuxCraftStrip` section on `/why-verifux`: two real
  stills from the live `02-nine-pillars` carousel source, reframed as design
  process rather than Verifux marketing (full reasoning in DECISIONS.md,
  including the render-pipeline bug the first attempt hit and how it was
  fixed).
- **Phase 6 (Design Intelligence given a real page): done**, 2026-12-01.
  Kish wanted to push the public `Design-Intelligence-Skill` GitHub repo as
  an offering, unsure whether a quick link would do or whether it needed a
  real explanation. Checked the actual numbers before deciding anything:
  1 GitHub star, 1 recorded use on the Agensi listing, both real but too
  small to cite, so the page leans on the one claim that's true and
  unfakeable instead, that this site itself was built by the same six-stage
  system, not a teaching version of it. New `/design-intelligence` page
  (`lib/content/design-intelligence.ts`, three new components), linked from
  the footer rather than primary nav (a judgment call, not a settled one,
  see DECISIONS.md), and added to `sitemap.ts`, `llms.txt`, `llms-full.txt`
  and `agents.md`, the last two explicitly instructing an AI agent never to
  quote a star or usage count for it.
- **Phase 7 (reverse the 19 Nov font decision, retune typography): done**,
  2026-12-03. Kish reported the font had "reverted," disputed it strongly
  after the live site was verified correct (Puppeteer computed-style checks,
  independently re-verified by Mark); the real answer turned out to be in
  the historical record itself, not a bug: a 19 Nov decision log entry
  (Designerama HQ in Notion) showed a Plus Jakarta Sans + IBM Plex Sans
  variant had been built, compared side by side, and rejected at the time
  in favour of Big Shoulders Display + Hanken Grotesk. Kish chose to reverse
  that call now. `app/layout.tsx` no longer loads Big Shoulders Display or
  Hanken Grotesk at all; the `[data-brand="designerama"]` override in
  `app/globals.css` that pointed at them is removed, so Designerama now
  inherits the exact same font tokens Portfolio already used. Also retuned
  heading leading and tracking sitewide (the old values were tuned for the
  condensed Big Shoulders metrics and read as squashed on Plus Jakarta Sans),
  shrank the homepage hero heading, and removed a forced-uppercase transform
  from six real content headings (service tier titles, Verifux pillar names,
  process step titles, Design Intelligence stage names, work-grid titles)
  that were already proper-cased in their source content. Full reasoning,
  including the investigation timeline, in `docs/DECISIONS.md`.

## What this is

A Next.js 14 / TypeScript / Tailwind / Framer Motion rebuild of Kishan Rama's
site, covering two brand contexts in one codebase:

- **Designerama** (`/`) — the AI design consultancy home, dark theme.
- **Portfolio** (`/portfolio`) — Kishan's personal case-study portfolio, light theme.

## Where things stand right now

- **Kishan confirmed the site ready to ship as of 2026-07-17.** Latest
  `designerama-static.zip` at the repo root is a fresh root build (no
  `/new` prefix) with everything through the mobile nav, Speaking section,
  Verifux Spotlight link, and footer logo resize — verified locally before
  packaging. Ready for upload to `www.designerama.co.za` root.
- Local dev server: `npm run dev` → http://localhost:3000. Confirmed working.
- Deploy target: **www.designerama.co.za root** (no `/new` prefix). The
  `/new` test-path phase is over — `designerama-static.zip` is now built
  with no `NEXT_PUBLIC_BASE_PATH` and verified locally (served from `out/`
  via a plain static server) before every upload. See DEPLOYMENT.md,
  including the "do you have to re-upload the whole thing every time"
  answer (short version: yes, for any code/content change, because Next's
  static export hashes chunk filenames on every build).
- Production build (`npm run build`) and static export (`npm run export`)
  both pass clean with no TypeScript errors.
- Both Designerama and Portfolio navs now have a working mobile hamburger
  menu — this was a real gap before 2026-07-17 (nav links and CTA were
  simply hidden below the `md` breakpoint with nothing to replace them).
- A visual design system reference exists at
  [`designerama-design-system.html`](../designerama-design-system.html) —
  self-hosted, no build step, open directly in a browser. Documents both
  brand contexts against real source values (colour, type, spacing, motion,
  components, the MX/BX/AIX/DX framework, voice/copy rules).
- The site has real fundamentals now: `public/robots.txt` (crawlable),
  `app/sitemap.ts` (auto-generated), `app/icon.png` (favicon), and live GA4
  analytics. See the Known-correct facts section below and DEPLOYMENT.md.

## The live-site migration plan (important — read before deploying)

This is the target state, confirmed with Kishan 2026-07-15, and now in
progress as of 2026-07-16:

1. **This codebase becomes the live root of `designerama.co.za`.** As of
   2026-07-16, Kishan is uploading root builds directly (no `/new` prefix)
   for testing at the live domain.
2. **The current live site** (the 2010-era brand/portfolio site, source preserved
   in [`website_old/`](../website_old)) **moves to `designerama.co.za/visual`**.
   It is not being discarded — `website_old/` is the literal source for that
   future `/visual` deployment. Do not delete it. This move is a separate,
   manual step on the hosting side and is not automated by this repo's build.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the exact rebuild steps required when
moving from the `/new` test path to the live root (the static export bakes in
a path prefix at build time, so this is not just a copy-paste).

## Known-correct facts (verified against source, not guessed)

- **The portfolio hero shows a faint portrait on mobile** (added 2026-08-12,
  revised 2026-08-13, block 5): a `sm:hidden` copy at `opacity-[0.32]` with
  natural colours (no grayscale, no brightness filter, no blend mode), masked
  heavily to the right edge (`transparent 82%` left, `transparent 100%`
  bottom). The white shirt dissolves into the white page naturally; face and
  hair show as warm subtle presence. Text reads cleanly on top. Desktop keeps
  its own portrait.
- **The contact form has client-side validation** (added 2026-08-20): name
  (required), email (required + format check), message (required). Inline error
  messages, accent border on invalid fields, `aria-invalid`, focus-to-first-error.
  One shared `ContactForm.tsx` component used on all three CTA sections.
- The `/why-verifux` page
  carries a `FAQPage` JSON-LD (4 Q&A) and `/services` a `HowTo` JSON-LD (3
  steps), both per-page, drawn from existing copy, not in `StructuredData.tsx`.
  `layout.tsx` has a `<noscript>` `cursor: auto` fallback so a failed cursor
  hydration never hides the pointer. This completes blocks 1-7 of the upgrade.
- **The live site is static-only, no CMS/PHP** (as of the 2026-08-12 security
  incident). A stale WordPress at `public_html/blog` was hacked and served
  malware; it and the legacy `/verifux` folder were deleted. Do not reintroduce
  WordPress or any PHP app. Deploys include a hardened `.htaccess` (deny PHP,
  `Options -Indexes`, security headers). Host is xneelo. See DECISIONS.md and
  the memory `security-incident-wordpress-compromise.md`.
- **No "twenty-six years / 26 years" age reference anywhere**, removed
  2026-08-12 at Kishan's request (age-bias concern). Don't reintroduce a years
  count. Reach figures ("26-30M users") are fine, they're audience scale. Key
  replacements: portfolio hero "I design products / millions actually use.";
  Designerama About heading "One discipline, sharpened."; About stat "30M+ /
  Users reached across shipped products". See DECISIONS.md.
- **Verifux is live; product CTAs point to verifux.app**, updated 2026-08-12.
  Status copy reads "Now live / Live" (not "building / early stage"). The old
  `designerama.co.za/verifux` link is retired. Don't reintroduce pre-launch
  framing. Verifux is still not a separate entity in `StructuredData.tsx`.
- **The Designerama hero has a Framer Motion entrance** (`Hero.tsx`, client
  component): three staggered clip-up lines, accent line last with a scale
  pulse, plus a `.hero-ambient` accent blob. Accordions pulse their chevron
  circle while closed. About paragraphs light grey-to-white on scroll. All gated
  on reduced motion. Don't convert these to video/Remotion.
- **The services tier "starting point" text uses the body font** (IBM Plex
  Sans, sentence case, 14px), not `font-mono`/uppercase; tiers are numbered
  01-05 with a consistent pricing line (fallback "Scoped in conversation").
- **The services page shows pricing hints on the first two tiers only**,
  added 2026-08-12. `ServiceTier` in `lib/content/services.ts` has an
  optional `pricingHint`; Systems Diagnosis ("Engagements from R40,000") and
  Diagnosis-Led Redesign ("Scoped to the audit findings, typically R60,000
  to R150,000") set it, the other three leave it undefined (scoped
  conversationally). `ServicesList.tsx` renders it as a muted line below
  `startingPoint` only when defined (`text-ink-dim text-[0.82rem] font-mono`).
  Numbers confirmed by Kishan; don't add hints to the other three tiers
  without being asked.
- **The portfolio trust strip renders real client logos as uniform black
  marks, not text**, changed 2026-08-12. Eight transparent PNGs in
  `public/images/logos/` (supersport, dstv, fnb, bobshop, hollard, cocacola,
  joburg, barclays), all pre-baked to black on transparency. **FNB is a black
  circle with a white tree** (`fnb2.png` supplied by Kishan, used as-is), not
  a black silhouette. `TrustStrip.tsx` renders them at 38px height, full
  strength by default, 55% opacity on hover, with a 148px `max-width` cap so
  Barclays (a wide wordmark) doesn't dominate. **No CSS recolour filter** is
  applied (files are pre-baked; a filter would blacken FNB's white tree).
  `trust.logos` in `lib/content/portfolio.ts` is `{ id, label, file }`
  objects. **The Joburg (City of Johannesburg) logo is a deliberate,
  Kishan-approved exception to the no-Johannesburg rule** (a real client he
  worked on); don't remove it as a rule violation, and don't treat it as
  licence to add JHB/SA references in copy. See DECISIONS.md.
- **CTAs use an inline `components/shared/ContactForm.tsx`, not `mailto:`
  buttons**, added 2026-08-11. Submits via `fetch` to FormSubmit.co (same
  service as the live Verifux contact form), endpoint overridable via
  `NEXT_PUBLIC_FORM_ENDPOINT` (default
  `https://formsubmit.co/hello@designerama.co.za`). Used in three places:
  Designerama `/#cta`, Designerama `/services` bottom CTA, and Portfolio
  `#contact` (which also keeps a LinkedIn secondary link). The message
  label, placeholder, and email subject are props: Designerama/Services use
  the diagnosis framing, Portfolio uses a personal framing. Footer `mailto:`
  links kept as a fallback. Don't reintroduce mailto CTAs. See DECISIONS.md
  for the FormSubmit-over-Formspree reasoning.
- **Homepage sections are numbered 01 to 06 sequentially**, changed
  2026-07-29: 01 Diagnose, 02 How it works, 03 Why diagnosis matters, 04
  Selected work, 05 About, 06 Start here. Previously "Why diagnosis
  matters" and "About" carried no number. Don't reintroduce the gap.
- **Footer copyright year is computed at build time**
  (`new Date().getFullYear()` in both `Footer.tsx` components), not
  hardcoded, changed 2026-07-29 after the year had drifted to a stale
  "© 2027". Content files (`lib/content/designerama.ts`,
  `lib/content/portfolio.ts`) hold only the trailing "Designerama. All
  rights reserved." text, not the year.
- **Designerama's internal nav/footer hash links are path-absolute**
  (`/#work`, `/#about`, `/#cta`, not `#work`), changed 2026-07-29, and
  render via `next/link` in `Nav.tsx` and `Footer.tsx`. This is prep for a
  second Designerama route (Phase 2's `/services`), don't revert to bare
  hash hrefs on those two components.
- **Designerama now has three routes**: `/` (home), `/services`, and
  `/why-verifux`, added 2026-07-29. All three share the same `Nav`/`Footer`.
  The nav's "Verifux" link points to `/why-verifux` (internal), not the
  external product directly, the external product is reachable via that
  page's own closing CTA. "Blog" was dropped from the nav/footer, not
  relabelled, don't re-add it without confirming the content is real and
  diagnosis-relevant.
- **Verifux's framework facts (MX/BX/AIX, 54 checkpoints, 9 pillars, DX
  separate/optional) are single-sourced in `lib/content/verifux.ts`'s
  `pillars` export**, changed 2026-07-29. The homepage's Diagnose section no
  longer has its own copy, it's a static teaser linking to `/why-verifux`.
  If editing the framework facts, edit them in exactly one place.
- **`CaseStudyData` has four optional depth fields** (`constraints`,
  `alternativesConsidered`, `researchMethod`, `lessonsLearned`), added
  2026-07-29, all undefined on the six existing case studies. Never fill
  these with invented content, only real recollection confirmed by Kishan.
- **`public/llms.txt` is the canonical LLM-crawler summary** of the site,
  added 2026-07-29. If Verifux framework facts, Kishan's bio, or any core
  page changes, update this file too. Verifux's own AIX pillar checks
  sites for exactly this file.
- **JSON-LD structured data lives in `components/shared/StructuredData.tsx`
  and is rendered site-wide via `app/layout.tsx`**, added 2026-07-29. One
  `@graph` with Organization + Person + WebSite. Facts grounded in
  existing content; if the Organization/Person facts change (email, URL,
  logo path), edit this file. Don't add a Product/SoftwareApplication
  entity for Verifux here, that structured data belongs on Verifux's own
  domain, not on Designerama's marketing site.
- **`lib/metadata.ts`'s `OG_DEFAULTS` is site-wide OpenGraph baseline**
  (type/siteName/locale). Every page's `openGraph` override must spread
  `...OG_DEFAULTS` first, because Next 14 replaces the `openGraph` field
  wholesale on merge rather than merging its constituent fields.
- **`Accordion` has `aria-controls`, `role="region"`, and a `label` prop**,
  added 2026-07-29. If adding a new Accordion caller, pass a meaningful
  `label` describing what the button toggles; leaving the default is
  acceptable but not ideal.
- **Insights section is not in the Designerama repo**, removed
  2026-07-29 after a same-day build-and-revert. The `lib/content/insights.ts`
  data file, `Teardown.tsx` template, and `InsightsList.tsx` listing are
  parked at
  `~/.claude/projects/-Users-kishanrama-Documents-Designerama/parked-work/insights-for-verifux-website/`,
  intended for the Verifux marketing site. If a future session wants to
  reintroduce Insights to Designerama, first confirm that the
  positioning decision (teardowns are Verifux-product marketing, not
  Designerama consulting) hasn't been re-evaluated.

- **Verifux's real framework** is the MX / BX / AIX triad — 54 checkpoints
  across 9 pillars — plus a separate, optional DX (design excellence) craft
  score that does *not* factor into the 54-checkpoint score. This was
  confirmed by reading `/Users/kishanrama/Documents/Verifux/heuristics.js`
  directly and cross-checking the live `designerama.co.za/verifux` page.
  An earlier draft of this site's copy guessed "8 pillars / 48 checkpoints /
  UX-DX-MX-AIX" — that was wrong and has been corrected everywhere. See
  [DECISIONS.md](./DECISIONS.md) for the full note.
- **Designerama is dark-only, Portfolio is light-only.** There is no theme
  toggle. Don't add one without being asked.
- **GA4 analytics is live**, Measurement ID `G-3C5292GLX7`, baked directly
  into `components/shared/GoogleAnalytics.tsx` as the default (not a secret,
  so no env var required to activate it). See DEPLOYMENT.md.
- **Verifux Spotlight is a dedicated Portfolio section, settled.** It was
  briefly removed in favour of a work-grid tile, then explicitly reverted —
  keep the dedicated section with its hover-gradient treatment. Selected
  Work's grid simply has no Verifux tile; don't re-add one without asking.
- **`website_old/` was audited for reuse and nothing needed copying as-is**
  — its `robots.txt` blocks all crawlers, its licence/readme are WordPress
  boilerplate, and its Google Analytics ID (`UA-18944179-2`) is permanently
  dead (Universal Analytics sunset 2023-07-01). Don't resurrect any of these
  three specifically. See DECISIONS.md for the full breakdown.
- **DStv Now case study is gone entirely**, not just unfeatured — the
  `WorkItem` object and its `/portfolio/dstv` route were both removed
  2026-07-16. Don't re-add it without being asked.
- **Designerama home accordion defaults**: Diagnose (01), How It Works
  (02), **and Why Diagnosis Matters** all default **closed**; Selected
  Work (03) stays open. Why Diagnosis Matters flipped open→closed
  2026-07-17 (same request that added the ambient motion behind it) —
  see DECISIONS.md if it needs to change again.
- **Portfolio's old Stats block (26+/26-30M/40%/CUA) is gone**, removed
  2026-07-17 along with the now-unused `Stats.tsx` component and `stats`
  content export. Don't re-add it without being asked.
- **Portfolio's Verifux Spotlight card is a real link** to
  `https://www.designerama.co.za/verifux`, added 2026-07-17. It wasn't
  clickable before.
- **Conference speaking is now on the site**, sourced from Kishan's actual
  CV (`Kishan_Rama_CV_2026.pdf`), added 2026-07-17: a dedicated "Speaking"
  section on Portfolio (UX Africa Summit 2025, UPTechX Conference 2025),
  plus a credential line in Designerama's About section. The CV's venue
  details ("Sandton Hotel, Johannesburg") were deliberately dropped per the
  no-JHB/SA rule below; institution names (AMC International, University
  of Pretoria) were kept as factual attribution, same as real client names
  elsewhere on the site. The CV's "8-pillar, 48-checkpoint" Verifux
  description was NOT used — it's outdated; the site keeps the
  verified-correct 54-checkpoint/9-pillar MX/BX/AIX+DX figure already
  confirmed against `heuristics.js`.
- **The proof/stats row is gone from every case study**, removed
  2026-07-20 along with the `proof` field from `CaseStudyData` in
  `work.ts`. Don't re-add it to `CaseStudy.tsx` without being asked.
- **DStv TV Guide is the first case study rebuilt with real media**:
  a horizontal drag-scroll carousel (`ImageCarousel.tsx`) through 9 real
  presentation slides, and a scrollable, click-to-zoom prototype viewer
  (`PrototypeViewer.tsx` + `Lightbox.tsx`). This is the reference pattern
  for upgrading the remaining case studies (SuperSport, GOtv, bidorbuy,
  FNB, DStv Rewards) one at a time, per Kishan's stated intent to work
  through selected work "one at a time until its perfect and beautiful."
  See DECISIONS.md for the full build history. Headline and intro were
  aligned 2026-07-20 to the mobile-feed framing (dropped "lean-back and
  lean-forward"). **Dates corrected to 2025** (tag, eyebrow, meta
  Duration) 2026-07-20, per Kishan's explicit instruction, resolving the
  discrepancy between the slide deck's own 2025 date and the case
  study's original 2017-2018 meta. Role/client fields left untouched.
- **FNB Digital Banking is the second case study rebuilt**, using the
  same `ImageCarousel.tsx` in both media slots (not the prototype
  viewer): top slot is FNB 1-4 (Private Clients, Savings Pocket,
  Channel Islands, Call Deposit), bottom slot is FNB 5-8 (Save + Invest,
  Call Deposit Account, Home Loans, Premier Banking). The carousel
  component was generalized to take real per-image width/height instead
  of DStv's hardcoded aspect ratio, since FNB's screenshots are a
  different ratio (~1.85:1 vs ~1.55:1). **Digital Wiki copy corrected**
  2026-07-20: "I conceived and built" to "I helped build," per Kishan.
- **bidorbuy is the third case study rebuilt**, top slot is the original
  pre-redesign bidorbuy.co.za (6 images), bottom slot is the current
  live Bob Shop rebrand (4 images). Added a `cropRatio` prop to
  `ImageCarousel.tsx` (top 4:3, bottom 16:9) since bidorbuy's source
  images span very inconsistent ratios (0.96:1 to 1.82:1), unlike
  FNB's consistent set, plus click-to-zoom (reused `Lightbox.tsx`) so
  cropped content is still viewable full-size. One bottom-slot image
  (`bob2.jpg`) is a screenshot of Kishan's own logged-in account page;
  four lines of personal info (name, location, email, User ID) are
  blurred via `ffmpeg`, at his explicit request.
- **SuperSport is the fourth case study rebuilt**, the first with a
  four-slot layout: situation and approach each get a primary carousel
  plus a secondary horizontal-scroll-with-zoom block directly below it
  (new `situationSecondary` / `approachSecondary` fields on
  `CaseStudyData`). Situation: 6-image carousel (`ss-web0` to `ss-web5`,
  SuperSport.com web) + `ss-mobile1` (a wide mobile-screens montage).
  Approach: 6-image carousel (`ss01` to `ss06`, homepage and Match
  Center) + `ss07` (a 20116px-wide strategy-deck panorama that turned
  out to be real evidence for the case study's existing "nudge theory" /
  "OneBox" / "behavioural economics" copy, not just decoration).
  `PrototypeViewer.tsx` gained an `orientation` prop for the new
  horizontal mode, `Lightbox.tsx` a matching `wide` prop. Fixed a real
  bug along the way: `PrototypeViewer` never set `loading="eager"` on
  its image (unlike `ImageCarousel`, which got that fix in the very
  first DStv pass), so both new horizontal blocks silently failed to
  load until scrolled into view. Remaining case studies to rebuild one
  at a time: GOtv, DStv Rewards.
- **Carousel images always fill the full frame width now**, fixed
  2026-07-21. Every card's image was previously sized from its own
  intrinsic aspect ratio (`w-auto`), which left a blank gap next to
  narrow-rendered images whenever `cropRatio` forced a frame shape very
  different from the real image (bidorbuy, SuperSport). Redesigned:
  image always renders `w-full h-auto` (full width, edge to edge), and
  each card wraps it in its own `overflow-y-auto` so any excess height
  scrolls vertically inside that card, matching how `PrototypeViewer`
  already handled a single tall image. `cropRatio` still exists (same
  name, unchanged prop signature) but now means "the visible window
  before scroll," not "crop to this ratio." Applies to every case study
  using `ImageCarousel`, not just the two that use `cropRatio`.
- **Zoom trigger is a magnify-icon button, bottom-right, not whole-card
  click**, changed 2026-07-21. Text hint ("Click to view full size")
  replaced with a small always-visible icon on every `ImageCarousel`
  card and both `PrototypeViewer` orientations. `PrototypeViewer` kept
  its whole-frame click-to-zoom (only the icon changed there);
  `ImageCarousel` moved to icon-only since whole-card click became
  ambiguous once each card scrolls vertically on its own.
- **Portfolio mobile nav always shows "← Back to work"** on case study
  pages now, fixed 2026-07-21. Was `hidden sm:inline`, reachable only
  via the hamburger's secondary links on mobile. Don't re-hide it below
  `sm` without being asked.
- **GOtv is the fifth case study rebuilt**, 2026-07-21. Situation:
  5-image carousel (`gotv1` to `gotv5`, Get GOtv marketing/package/
  discovery pages) + a secondary `PrototypeViewer` (vertical) showing
  `gotv-guide1`, the TV Guide schedule grid. Approach: 6-image carousel
  (`gotv-ss1` to `gotv-ss6`, MyGOtv dashboard, subscriptions, billing).
  `ImageCarousel` gained a `min-w-[200px] sm:min-w-[260px]
  lg:min-w-[300px]` floor on card width, since GOtv's images are ~0.24:1
  (more extreme than SuperSport's 0.27:1), which without a floor would
  compute unusably narrow (~55-105px) cards even though the full-width/
  scroll behaviour itself was correct. Doesn't affect any other case
  study's card widths. **Open question for Kishan**: `gotv-guide1`
  shows a real TV Guide feature not mentioned anywhere in the existing
  situation/approach/outcome copy (which only covers dashboard,
  discovery, sign-in, payments, package selection) — flagged, not
  applied. Remaining case study to rebuild: DStv Rewards.
- **GOtv TV Guide copy gap resolved**: Kishan confirmed the line should
  be added; approach copy now mentions "a TV Guide with a full channel
  schedule and live-events filter" alongside the other self-service
  flows.
- **Horizontal drag-to-scroll no longer gets hijacked by image drag**,
  fixed 2026-07-21. Starting a drag on top of a card's `<img>` (as
  opposed to the gap between cards) used to trigger the browser's
  native image-drag-ghost behaviour instead of the carousel's own
  drag-to-scroll, making only the narrow gaps reliably draggable. Fixed
  with `e.preventDefault()` in the track's `onPointerDown` for mouse
  pointers. Applies everywhere `ImageCarousel` is used.
- **Vertical scrollbar hidden on every carousel card, replaced with
  glass-effect up/down arrow buttons**, matching the existing magnify
  button's style. Same treatment (up/down or left/right depending on
  orientation) applied to `PrototypeViewer`.
- **Scroll arrows now reliably appear when a card's image overflows**,
  fixed 2026-07-21. Root cause: `onLoad` alone missed the layout reflow
  from an image's placeholder aspect ratio to its real decoded ratio,
  especially for cached images. Fixed with a `ResizeObserver` on the
  `<img>` DOM node itself (via a new ref forwarded through `next/image`)
  so the overflow check reruns whenever the image's actual box size
  changes. See `docs/DECISIONS.md` for the full lesson if this pattern
  is needed again.
- **Fixed a real bug**: cards without explicit per-image `width`/
  `height` fell back to using `cropRatio`'s numbers (e.g. `[4,3]`) as
  literal pixel dimensions. Now falls back to a fixed 1920x1241 default.
- **DStv Rewards is the sixth and final case study rebuilt**, 2026-07-21,
  completing this rebuild initiative. Situation: 5-image carousel
  (`rewards1` to `rewards5`) + a secondary `PrototypeViewer` (horizontal)
  showing `rewards-app1`, the app's Reconnect Challenge flow. Approach:
  5-image carousel (`rewards6` to `rewards10`). All source images resized
  to 1920px wide, cutting page weight and localhost load time.
- **DStv Rewards copy corrected, a real scope overclaim.** Previous copy
  said the whole rewards program ("discovery, redemption, an
  account/rewards-history view") was designed end to end. Kishan
  corrected this: DStv Rewards already existed; the actual work was two
  specific gamified challenge campaigns added on top of it (Upgrade &
  Earn, Reconnect) to promote package upgrades and service reconnections.
  Headline, intro, situation, approach and outcome all rewritten to this
  narrower, accurate scope. Don't re-broaden this back to "designed the
  rewards experience" without being asked.
- **Superseded: custom drag-to-scroll on carousel cards is now removed
  entirely**, 2026-07-21, later the same day as the `scroll-smooth` fix
  above. That fix was real, but Kishan reported the interaction still
  felt broken. Rather than keep patching a hand-rolled pointer-drag
  system that competed with each card's own vertical scroll and the
  page's scroll for the same pointer, removed it outright. Carousels now
  scroll via native `overflow-x` (trackpad swipe, shift+wheel) plus a
  **newly draggable accent progress bar** below the track, the primary
  mouse-driven way to scroll a carousel now. Don't re-add pointer-drag
  capture directly on the cards without being asked.
- **Superseded within the hour: the wheel-forwarding fix above was
  reverted.** It fixed the page-scroll trap but broke a feature Kishan
  wanted kept — vertical scroll within a card to see the rest of a tall
  image. The actual correct fix needed no JS: `overscroll-contain` on
  the card's scroll wrapper was blocking the browser's own default
  scroll-chaining. Removing it (default `overscroll-behavior: auto`)
  gets both properties for free — card scrolls first, page continues
  once the card's own scroll is exhausted. See `docs/DECISIONS.md`.
- **Added left/right chevron buttons flanking each carousel's draggable
  bar**, matching the accordion's chevron style (bordered circle) rather
  than the glass/blur buttons used elsewhere on cards. Pages the track by
  80% of its visible width per click, smooth scroll, dims/disables at
  either end.
- **Real gotcha hit and documented, even though the fix it belonged to
  was later superseded**: React's `onWheel`/`onTouchMove` props are
  registered passive internally, so `e.preventDefault()` inside them
  silently no-ops; needs a manual `addEventListener(...,
  { passive: false })`. Keep this in mind for any future component that
  genuinely does need to intercept wheel/touch, just don't reach for it
  as the first fix for a scroll-trap complaint — try removing
  `overscroll-contain` first. See `docs/DECISIONS.md` for both this and
  the `scroll-behavior: smooth`-vs-direct-writes lesson.
- **Carousel/prototype affordances are hover-only now** (2026-07-21):
  magnify button and up/down scroll arrows start hidden (`opacity-0`) and
  fade in on `group-hover` (card/frame wrapper carries `group`), plus
  `focus-visible` for keyboard. Glass styling retained. Don't make these
  always-visible again without being asked.
- **Case-study tile tags carry no date ranges** (2026-07-21). The grid
  tiles use a category/client descriptor ("MultiChoice Group",
  "E-commerce & auctions", "Banking"), not "2018 to 2025" style ranges.
  Full dates still live in each case study's eyebrow + meta block. Don't
  put date ranges back on the tiles.
- **The Portfolio "How I work" (Method) section is a `defaultOpen={false}`
  `Accordion`** — collapsed by default (Kishan clarified he wanted it
  closed, not open), using the same shared Accordion as the
  Designerama-side WorkList/Process.
- **Legacy/earlier-work images link to www.designerama.co.za/visual** (the
  old portfolio archive), new tab. The GEDA and JoziBond images now use the
  real source art from `website_old/Projects_Images/` (`5_1.jpg` and
  `11_3.jpg`). Note `5_5.jpg` was deliberately avoided — it contains a GEDA
  business card with a real person's name/phone.
- **Footer copyright is "© 2027 Designerama. Kishan Rama. All rights
  reserved."**
- **Carousels have NO left/right chevron buttons.** They were briefly added
  as a drag-bar aid, then removed once the draggable accent bar proved
  reliable. The bar (plus native trackpad/shift-wheel) is the scroll
  control. Don't re-add chevrons without being asked.

## Standing constraints (do not re-litigate without being asked)

- No em dashes or en dashes anywhere in copy. Use commas, periods, mid-dots
  (`·`), or "to" for date ranges instead (e.g. "2017 to 2018"). Exception:
  compact numeric reach/range figures like "26-30M" keep a plain hyphen —
  that's a range notation, not sentence-level dash punctuation, and Kishan
  has explicitly asked for the hyphenated form there over "26 to 30 million".
- No Johannesburg / JHB / South Africa location references in copy anywhere
  on the site (explicitly removed once already — don't reintroduce it).
- `/Users/kishanrama/Documents/Verifux` is a separate, live production
  codebase. Read from it for ground-truth facts if needed, but never edit or
  delete anything in it.
- Never fabricate case-study facts, dates, or outcomes not evidenced by a
  real source.
- Buttons are flat accent colour, no gradient fill.

## Open / pending

- SuperSport case study still lacks real Figma-sourced images (blocked on
  Figma quota as of last check).
- GOtv Presentation slides — no additional usable Figma node-IDs found beyond
  what's already integrated.
- DStv Rewards project dates are approximate, not fully confirmed.
