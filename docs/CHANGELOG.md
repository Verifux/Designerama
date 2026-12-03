# Changelog

Dated log of substantive changes. For the *why* behind non-obvious calls, see
[DECISIONS.md](./DECISIONS.md). For current state, see
[PROJECT-STATUS.md](./PROJECT-STATUS.md).

## 2026-12-03, latest (real Verifux audit run, AIX fixes, accent contrast fix)

- **Ran a real, full 54-checkpoint Verifux audit against the live homepage**, on Kish's explicit
  authorization to use the local redemption-code test-mode bypass ("go into test mode and run
  it"). Score 69/100, 0 critical / 15 major / 21 minor. Real cost: ~$0.70-0.90 total across two
  runs, confirmed via the response's own `token_usage` field (not a Paddle charge, the bypass skips
  payment, not the underlying Claude API cost). Full breakdown in `docs/DECISIONS.md`.
- **Before acting on any finding, verified it against live source first** and found a real
  false-positive pattern in this specific run: the audit claimed the contact form has no
  placeholders, which directly contradicts both the live HTML and the source (`ContactForm.tsx`
  already had placeholders on every field). Traced two more false positives to actual bugs in
  Verifux's own engine, not Designerama issues, see `docs/BOARD.md` DR-14.
- **Fixed what was independently confirmed real.** Homepage had no FAQ content and no pricing
  stated anywhere in plain text or structured data (aix_06, aix_04, both MAJOR, both confirmed by
  reading the actual page before touching it). Added a real FAQ section to the homepage (reusing
  the exact already-published `/services` FAQ copy verbatim, `lib/content/services.ts`, no new
  facts invented) plus `FAQPage` and `Service` JSON-LD with the real R40,000 starting price
  (`app/page.tsx`). Added a focus-visible style to the mobile hamburger button, which had none at
  all (`components/designerama/Nav.tsx`).
- **Fixed a real, independently-calculated WCAG AA contrast failure**: `--accent` (#cc2a3f) on the
  Designerama dark background (#0a0a0a) measures 3.74:1, needs 4.5:1 for small text. Added a scoped
  `--accent-text` token (#d94558, 4.66:1) used only where accent-coloured text sits directly on the
  dark background (eyebrow labels, inline link+arrow treatments, form error text, small nav/footer
  hover states); `--accent` itself is untouched for buttons, focus rings, large/bold headline text
  and decorative icons, all of which only need 3:1 and already pass. Same pattern already used to
  fix the identical problem on Verifux's own marketing site in July, see
  `verifux-brand-red-contrast.md`. Portfolio's light background already clears 4.5:1 with plain
  `--accent`, so the new token equals `--accent` there, no visible change on that brand.
- **Not touched**: the other ~30 non-AIX findings from this audit run, given the demonstrated
  false-positive rate; DR-13 (whether to expose an agent-callable contact tool, a product decision)
  stays open, not implemented.
- Committed (`6cf0bde`), pushed, deployed (`./scripts/deploy.sh --go`). Mark independently
  re-verified the live, shipped state afterward (not just the pre-ship state): FAQPage/Service
  JSON-LD and the real R40,000 price confirmed live, the hamburger's `focus-visible` classes
  confirmed in both source and the deployed CSS bundle, `--accent-text: #d94558` confirmed scoped
  correctly (designerama brand only, small text only, large headline text left on plain `--accent`,
  confirmed via `Hero.tsx`), and present in the live CSS bundle. DR-14 (the two engine bugs) handed
  to Veo to independently verify against the real engine source and log in his own docs.
- See `docs/BOARD.md` DR-12/13/14/15 and `docs/DECISIONS.md` for full reasoning.

## 2026-12-03, later again (Mark's first standing-rule sweep, two overclaims fixed)

- **`/why-verifux` and the AI Product Strategy tier no longer describe `@verifux/cli-pro` as
  open-source or MCP-registry-listed.** Only `@verifux/mcp` is; `cli-pro` is real and working but
  proprietary and manually-keyed. The two tools' claims are now separated instead of conflated.
- **`/design-intelligence`'s FAQ JSON-LD still said "four skills"** after the visible copy was
  already fixed to five. An agent reading the structured data would have gotten it wrong even
  though a human scrolling the page wouldn't have. Fixed to match.
- Commit `fd5e7ca`. Full findings, including what Mark confirmed clean and what he flagged as
  correctly out of scope, in `docs/DECISIONS.md`.

## 2026-12-03, later still (board + standing Mark review)

- **`docs/BOARD.md` created**, `DR-1` through `DR-10`, the real open items that had been sitting as
  prose moved into tracked tickets. Mirrors Verifux's board structure; does not mirror its Slack
  List, that pattern is documented in Verifux's own board as unreliable (Pro-plan lock risk, a
  write API that rejected valid record IDs), so a plain channel message is the Slack mirror instead.
- **Fixed two real staleness bugs caught while reviewing open items**: `/privacy`'s heading still
  had pre-Phase-7 leading/tracking (missed because it's inline in the page file, not a shared
  component); `/design-intelligence` still said "four skills" a day after the real repo shipped
  v1.7.0 with two more (`audit-snapshot`, `jury`), and didn't mention `audit-snapshot` at all.
  Commits `e275fce`, `123997c`.
- **Mark now reviews every load-bearing claim as standard practice**, not only when disputed,
  per Kish's explicit instruction. See `docs/DECISIONS.md`.

## 2026-12-03 (Phase 7: font system unified, typography retuned)

- **Designerama no longer loads Big Shoulders Display or Hanken Grotesk.**
  `app/layout.tsx` drops both `next/font` calls entirely; `app/globals.css`
  drops the two-line `[data-brand="designerama"]` override that pointed at
  them. Designerama now inherits the same root `--font-display`/`--font-body`
  tokens Portfolio already used (Plus Jakarta Sans, IBM Plex Sans), confirmed
  by computed style, not just by reading the CSS.
- **Heading leading and tracking retuned sitewide.** Every heading across
  both brands was running leading between 0.98 and 1.14 and tracking as
  tight as -0.02em, values tuned for the condensed display font that's now
  gone. Brought up to roughly 1.15-1.25 leading and -0.005em tracking so
  lines have real air between them on the new, more open typeface.
- **Homepage hero heading shrunk.** `clamp(38px,6vw,84px)` to
  `clamp(32px,5vw,68px)`.
- **Forced uppercase removed from six real content headings**: the three
  service tier titles, the three Verifux pillar names, the three process
  step titles, the six Design Intelligence stage names, and the work-grid
  case study titles. All were already proper-cased in their source content
  files; the caps were a CSS `text-transform` being applied on top. Left
  uppercase on actual UI labels (nav, eyebrows, footer, ticker tags), which
  is a different kind of element and was never in question.
- **Reverses a documented 19 Nov decision**, on Kish's explicit instruction,
  not a bug fix. Full account of the back-and-forth and how the historical
  record settled it is in `docs/DECISIONS.md`.

## 2026-12-01 (Phase 6 of strategic repositioning: Design Intelligence given a real page)

- **New `/design-intelligence` page.** Content in `lib/content/design-intelligence.ts`,
  three new components (`DesignIntelligenceHero`, `DesignIntelligenceSections`,
  `DesignIntelligenceCta`), FAQ JSON-LD. Explains the six-stage system
  (S0 to S4) this site itself was built with, links out to the free, MIT
  licensed GitHub repo, and bridges into `/services` for anyone who wants it
  applied to a real product rather than installed themselves.
- **Verified before writing a word of copy, not after.** Pulled the real
  GitHub repo stats (`gh repo view`, 1 star) and the Agensi listing status
  (WebFetch, 1 recorded use, passed an 8-point security scan). Both real,
  both too small to cite, so no usage or popularity number appears anywhere
  on the page, in `llms.txt`, `llms-full.txt`, or `agents.md`, the last two
  carry an explicit instruction not to quote one even if an agent finds it.
- **Linked from the footer, not primary nav.** `lib/content/designerama.ts`'s
  `footer.links`, plus `app/sitemap.ts`. Reasoning for the placement, and why
  it's a reversible call rather than a settled one, in `docs/DECISIONS.md`.
- **Agent-readiness files updated to match**: `public/llms.txt` gained the
  new core page, `public/llms-full.txt` gained a full section on the system
  with the same no-number discipline, `public/agents.md` gained an explicit
  instruction not to quote a star, download, or usage count for it.

## 2026-11-20 (Phase 5 of strategic repositioning: MCP/CLI proof, AI Product Strategy productised, Verifux craft strip)

- **Cited real, shipped tooling as evidence.** `/why-verifux`'s method
  section (`lib/content/verifux.ts`) now names `@verifux/mcp` (free,
  open-source, listed on the official MCP registry) and the `@verifux/cli-pro`
  CI gate as proof the audit engine isn't just a score to trust, the code is
  there to read.
- **AI Product Strategy tier productised.** `lib/content/services.ts` now
  lists implementing and calibrating that same CI gate in a client's own
  build pipeline as an explicit deliverable, not just "a plan for where AI is
  leverage."
- **New `VerifuxCraftStrip` section on `/why-verifux`.** Two real stills
  from the live `02-nine-pillars` carousel (`components/designerama/VerifuxCraftStrip.tsx`,
  content in `lib/content/verifux.ts`'s new `craftStrip` export), captioned
  as design process rather than Verifux marketing, kept inside the boundary
  already established by the Phase 4 Insights revert.
- **Fixed a render bug in the two new stills.** The first render (headless
  Chrome `--screenshot` on an isolated single-page extract of the carousel
  HTML) baked in a 40px band of flat colour at the top of both PNGs, not
  real page content. Re-rendered with `--print-to-pdf`, the same method the
  real carousel PDF exports already use cleanly, then converted to PNG.
  Verified by sampling the top-row pixel colour before and after, and again
  on the actual served `/_next/image` output, not just the file on disk.

## 2026-11-19 (xneelo deploy script, agent-readiness files, privacy page, services FAQ)

- **Deploys are scripted.** `scripts/deploy.sh` (dry run by default, `--go` to
  upload) builds `out/`, rsyncs to xneelo `public_html` over SSH key auth on
  port 2222, protects `.htaccess`, `cgi-bin/`, `.well-known/` and `visual/`, and
  verifies the live CSS. Pushing to git does not deploy. See DEPLOYMENT.md.
- **Agent-readiness files:** `public/llms.txt`, `llms-full.txt`, `agents.md`,
  `robots.txt` (names GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot,
  Claude-User, Claude-SearchBot, PerplexityBot, Google-Extended,
  Applebot-Extended, CCBot). Price lines quote the site wording exactly; no
  location, duration or VAT claims.
- **Portfolio font regression fixed** (found by Mark). The mono-font removal
  had also dropped the `IBM_Plex_Sans` `next/font` load, so Portfolio fell back
  to the browser default. Restored as `--font-plex`; `:root --font-body` now
  reads `var(--font-plex)`. Designerama stays on Hanken Grotesk.
- **`<main>` landmark** on home, services, why-verifux, portfolio and case
  study pages.
- **Contact form:** the spam-trap field has a real label, and the form carries
  `action` and `method="post"` so it has a target without JavaScript. The
  FormSubmit endpoint itself is unchanged and still unverified end to end.
- **`/privacy` (privacy and AI use)** added, linked from the Designerama
  footer, `sitemap.xml` and `llms.txt`. Facts only: GA4, FormSubmit, AI-readable
  pages, no chatbot or tools. Draft for Kishan's review; no retention period or
  AI-training statement because none is on record.
- **`/services`:** visible five-question buyer FAQ (`ServicesFaq`, content in
  `lib/content/services.ts`), FAQPage JSON-LD, and Service JSON-LD for all five
  tiers with an Offer only on the two priced tiers. Duration is stated as not
  published.
- Commits `35199b3` and `34b7414`.

## 2026-11-19 (Mono fonts removed, Hanken Grotesk on Designerama)

- **IBM Plex Mono removed.** Every `font-mono` class across the Designerama,
  portfolio and shared components is now `font-sans`; the `mono` entry is gone
  from `tailwind.config.ts`, and the `--font-mono` token and font import are
  deleted. Uppercase tracked labels (nav, eyebrow, ticker, buttons) now use the
  body face.
- **Designerama body font is Hanken Grotesk** (400/500/600), loaded through
  `next/font` as `--font-hanken` and applied via
  `[data-brand="designerama"] { --font-body }`. The Portfolio brand keeps its
  existing `--font-body` / `--font-display` tokens, unchanged.
- **Design system updated** (`Design-system/designerama-design-system.html`):
  type specs now list Hanken Grotesk for Designerama body and labels, IBM Plex
  Sans for Portfolio body, and no monospace face.

## 2026-08-20 (Form validation, deployed)

- **Contact form validation added.** `ContactForm.tsx` had `noValidate` but no
  JS validation, allowing empty submissions. Added client-side validation: name
  (required), email (required + format), message (required), with per-field
  inline error messages, accent border on invalid fields, `aria-invalid` +
  `aria-describedby`, focus-to-first-error, and errors clearing on input. One
  shared component used on Designerama CTA, Portfolio CTA, and Services CTA.
- **Deployed to live site** with portrait fix (Version A) and form validation.

## 2026-08-13 (Block 5 polish: mobile portrait treatment revised)

- **Mobile portrait treatment revised.** The previous `brightness-[0.4]` +
  `grayscale` + `opacity-[0.6]` approach created an unappealing dark grey cast
  that made the meta text unreadable. Replaced with a natural-colour treatment:
  no filters, `opacity-[0.32]`, stronger left mask (`transparent 82%`). The
  white shirt dissolves into the white background naturally; only the face and
  hair show as a warm, subtle presence. Text reads cleanly on top.

## 2026-08-12 (Blocks 5-7: mobile portrait, cursor fallback, FAQ/HowTo schema)

- **Block 5 (DX) - portrait on mobile.** The portfolio hero portrait was
  `hidden sm:block` (invisible on phones). Added a mobile-only (`sm:hidden`)
  version as faint right-edge atmosphere behind the hero text: same image,
  grayscale, `opacity 0.17`, `mix-blend-mode: multiply`, with a heavy
  left+bottom mask fade so the left-aligned headline stays fully readable at
  375px. Desktop portrait untouched.
- **Block 6 (MX) - custom cursor CSS fallback.** Added a `<noscript>` style in
  `app/layout.tsx` forcing `cursor: auto !important`, so if the cursor provider
  never hydrates the native pointer is never left invisible. The existing
  `cursor: none` rule is already gated on `data-custom-cursor`, and
  `CursorProvider` already skips touch/coarse-pointer and reduced-motion, so no
  other change was needed.
- **Block 7 (AIX) - FAQ and HowTo schema.** Added a `FAQPage` JSON-LD (4 Q&A) to
  `/why-verifux` and a `HowTo` JSON-LD (3 steps: Book a diagnosis, Review the
  findings, Scope the fix) to `/services`, as per-page `<script type="application/
  ld+json">` blocks (not in the site-wide `StructuredData.tsx`). All answers/steps
  are drawn from each page's existing copy, no invented facts. Both validate as
  well-formed JSON.
- Verified: clean `tsc`, clean static export (15 routes), `design:check` shows
  only the two pre-existing accepted items, JSON-LD parses, mobile portrait
  renders at 0.17 opacity with the headline readable at 375px.

## 2026-08-12 (Security incident: WordPress /blog compromise, cleaned)

- **The live site was compromised** and served a fake-Cloudflare "Human
  Verification" ClickFix malware page (paste-and-run Terminal lure). Root
  cause: a stale **WordPress install at `public_html/blog`** on the xneelo
  host got hacked (WP core tampered ~Aug 6; cloaker + `blog.zip` + a bloated
  9 KB `.htaccess` planted Aug 12). It was cloaked, served the scam to real
  visitors and clean content to bots/curl.
- **Cleaned:** deleted `/blog`, `blog.zip`, and the legacy `/verifux` folder
  (Verifux is at verifux.app now); re-uploaded a clean static bundle built
  fresh from Git, including a **hardened `.htaccess`** (denies PHP execution,
  `Options -Indexes`, security headers). Site verified clean and serving the
  latest build. Kishan enabled 2FA.
- **Standing outcome:** the live site is **static-only, no CMS/PHP** from now
  on. Do not reintroduce WordPress. See `docs/DECISIONS.md` and the persistent
  memory `security-incident-wordpress-compromise.md`.

## 2026-08-12 (Block 4 hero motion, age-signal removal, Verifux go-live, services rework)

Committed as three logical commits.

**Motion (block 4):**
- **Designerama hero motion signature** (`components/designerama/Hero.tsx`, now
  a client component). Headline reveals as three staggered lines, each clipping
  up from below with a slight rotation; the accent line ("It's badly diagnosed.")
  arrives last with a longer duration and a one-time scale pulse. One ambient
  accent blob drifts slowly behind the headline (`.hero-ambient` in
  `globals.css`). All gated on `useReducedMotion()`; the CSS blob is frozen by
  the global reduced-motion kill switch.
- **Accordion chevron pulse** (`Accordion.tsx` + `.accordion-toggle` in
  `globals.css`): the circle outline pulses toward red while closed
  (`aria-expanded="false"`), pauses on hover, frozen under reduced motion.
- **About paragraphs light grey to white on scroll** (`About.tsx`), replacing
  the old fixed lead-paragraph-white / rest-grey treatment.

**Age-signal removal (Kishan's call):** every "twenty-six years / 26 years"
reference removed sitewide. Portfolio hero "Twenty-six years shaping products"
to "I design products"; marquee "26 Years" to "Behavioural Science"; About
heading "26 years, one discipline." to "One discipline, sharpened."; About stat
"26+/Years" to "30M+/Users reached across shipped products"; two Designerama
prose refs reworded; portfolio meta description and four llms.txt lines de-aged.
Reach figures ("26-30M users") kept (audience scale, not age).

**Verifux go-live:** status copy flipped from pre-launch to live (spotlight
eyebrow "Currently building" to "Now live", "In active build"/"Early stage" to
"Live", hero sub "Now building Verifux" to "Now live: Verifux", work tile "Get
early access" to "Explore Verifux"). Both "Try Verifux" product CTAs repointed
from the stale `designerama.co.za/verifux` to **verifux.app** (also removes the
deploy-collision risk noted in DECISIONS).

**Services readability rework** (`ServicesList.tsx` + `services.ts`): the grey
text under each tier heading changed from cramped `font-mono`/uppercase/11px to
the readable body font (IBM Plex Sans), sentence case, 14px. Un-squashed the
tiers (wider left column, larger gaps and vertical padding, bigger bullets and
list spacing). Added tier numbers 01-05, a scannability intro line, a consistent
pricing line on every tier ("Scoped in conversation" where no `pricingHint` is
set), and tightened the two longest `forWho` sentences.

## 2026-08-12 (Pricing anchor on services, block 3 of the site upgrade)

- **Added an optional `pricingHint` field to `ServiceTier`** in
  `lib/content/services.ts`, populated on the first two tiers only:
  Systems Diagnosis ("Engagements from R40,000") and Diagnosis-Led Redesign
  ("Scoped to the audit findings, typically R60,000 to R150,000"). The other
  three tiers stay unpriced (scoped conversationally), `pricingHint`
  undefined.
- **`ServicesList.tsx` renders the hint as a small muted line below each
  tier's `startingPoint`, only when defined** (`text-ink-dim`,
  `text-[0.82rem]`, `font-mono`). Present but quiet, a self-qualification
  anchor, not a loud price tag.
- Numbers reviewed with Kishan and kept as-is (R40,000 read as conservative
  for the seniority and the global-facing positioning, not overpriced;
  keeping the R60,000 floor preserves a visible step up from the diagnosis
  tier, and the R150,000 ceiling preserves upside).
- Verified: clean `tsc`, clean static export, DOM confirms only the first
  two tiers render a hint at 0.82rem / IBM Plex Mono / ink-dim.

## 2026-08-12 (Trust strip real logos, block 2 of the site upgrade)

- **Portfolio trust strip now renders real client logos as uniform black
  marks**, replacing the plain-text client names. Eight logos in
  `public/images/logos/` (transparent PNG): SuperSport, DStv, FNB, bobshop,
  Hollard, Coca-Cola, Joburg (City of Johannesburg), Barclays.
- **All logos normalised to a single dark/black treatment** offline via a
  Pillow script: the colour/white-background source files were recoloured to
  black on transparency (white backgrounds keyed out). **FNB is the one
  exception**: a black circle with the acacia tree knocked out in white
  (Kishan supplied `fnb2.png` for this, used as-is), because flattening its
  multi-colour badge to solid black would have lost the tree.
- **`components/portfolio/TrustStrip.tsx`** renders each as an `<img>` (via
  `withBasePath`), single row on desktop / wrapping on mobile, uniform 38px
  height, `aria-label="Trusted by"`, `alt` per logo. `.trust-logo` in
  `globals.css`: full strength by default, muted (55% opacity) on hover, and
  a 148px `max-width` cap so very wide wordmarks (Barclays) don't dominate
  the row. No recolour filter (the files are pre-baked; a filter would have
  blackened FNB's white tree).
- **Logo height is 25% larger than the first pass** (30px to 38px, Kishan's
  call); source PNGs are 180px tall so there's headroom.
- **Content**: `trust.logos` in `lib/content/portfolio.ts` changed from a
  flat string array to `{ id, label, file }` objects.
- **Styled-text-wordmark approach was tried first and dropped** in favour of
  the real logos Kishan supplied. See `docs/DECISIONS.md`.
- **Joburg is a deliberate exception to the no-Johannesburg rule**, Kishan's
  explicit call (a brand he worked on). See `docs/DECISIONS.md`.
- Verified: clean `tsc`, clean static export (15 routes), all 8 logos present
  in `out/` and rendering at 38px.

## 2026-08-11 (Contact form replaces mailto CTAs, block 1 of the site upgrade)

- **New shared `components/shared/ContactForm.tsx`.** Inline contact form
  replacing the `mailto:` CTAs across the site. Fields: Name, Email,
  Company (optional), a configurable message field, and a hidden `_honey`
  honeypot for spam. Submits via `fetch` POST to FormSubmit.co (the same
  service already used on the live Verifux contact form), endpoint
  overridable via `NEXT_PUBLIC_FORM_ENDPOINT`, default
  `https://formsubmit.co/hello@designerama.co.za`. Inline success and error
  states, no page redirect. Accessible: real labels, `aria-live` regions,
  focus-visible accent rings. New `.cf-label` / `.cf-input` primitives in
  `globals.css` (using `color-mix` for the placeholder tint, not a Tailwind
  opacity modifier, which this project's tokens don't support).
- **Wired into three places**: Designerama `/#cta` (`components/designerama/Cta.tsx`),
  Designerama `/services` bottom CTA (`components/designerama/ServicesCta.tsx`),
  and Portfolio `#contact` (`components/portfolio/Cta.tsx`). The Portfolio
  form keeps the LinkedIn link as a secondary action below it. `mailto:`
  links kept in both footers as a fallback.
- **Message label and email subject are per-context.** Designerama and
  Services use the diagnosis framing ("What's not working?", subject "New
  enquiry from Designerama"). Portfolio uses a personal framing ("What's on
  your mind?", placeholder "A role, a project, or just to talk...", subject
  "New message from your portfolio site") to match its hiring/consulting
  context. See `docs/DECISIONS.md`.
- **`.claude/launch.json`** switched from a direct `node` invocation to
  `npx next dev` to work around an `EPERM: uv_cwd` error in the dev
  environment.
- Verified: clean `tsc`, clean static export (15 routes), FormSubmit
  endpoint and both label variants confirmed baked into the right pages.

## 2026-07-30 (SuperSport case-study depth shipped, provisional)

- **SuperSport case study extended with `researchMethod` + `lessonsLearned`
  fields** in `lib/content/work.ts`. `constraints` and
  `alternativesConsidered` deliberately left null (Kishan said no hard
  trade-offs and OneBox was a product-team call, not a solo decision).
- **Kishan reviewed and didn't fully like the depth-content approach.**
  SuperSport kept as-is per instruction ("keep it for SS only now"),
  provisional pending later revisit. **Do not add depth to any other
  case study** until the approach is revised. See `docs/DECISIONS.md`
  for full reasoning.

## 2026-07-29 (Phase 4 Insights built and reverted the same day)

- **Built** a full nine-teardown Insights section (routes
  `/insights` + `/insights/[slug]`, content in
  `lib/content/insights.ts`, renderer in
  `components/designerama/Teardown.tsx` + `Insights{Hero,List,Cta}.tsx`,
  wired into nav, footer, sitemap, and llms.txt). Nine real Verifux
  audits, each grounded in a source PDF at
  `/Users/kishanrama/Documents/Verifux/PDFs/`; no invention.
- **Reverted the same day** after Kishan reviewed. Public teardowns are
  Verifux-product marketing, not Designerama consulting collateral;
  they belong on the Verifux website. Publishing on Designerama would
  have blurred the positioning line the strategy explicitly protects.
- **Content preserved** at
  `~/.claude/projects/-Users-kishanrama-Documents-Designerama/parked-work/insights-for-verifux-website/`,
  outside both repos, for later use on the Verifux site.
- Build back to 15 routes (down from 25 during the brief build).
- See `docs/DECISIONS.md` for the full reasoning.

## 2026-07-29, later still (Phase 3 of strategic repositioning: AIX self-application, structured data, OG, a11y)

- **Added `public/llms.txt`** guiding LLM crawlers to canonical facts
  about Designerama, Kishan, and Verifux. Real emerging standard; Verifux's
  own AIX pillar checks for it.
- **Added JSON-LD structured data** (`components/shared/StructuredData.tsx`,
  wired into `app/layout.tsx`): one `@graph` with Organization, Person,
  WebSite. All facts grounded in existing content.
- **Set `metadataBase` and site-wide Open Graph + Twitter defaults** in
  `app/layout.tsx`. Every main route now emits `og:title`,
  `og:description`, `og:type`, `og:site_name`, `og:locale`, `og:url`, plus
  `twitter:card`, `twitter:title`, `twitter:description`, and a canonical
  URL. Case studies get `og:type=article`.
- **Added `lib/metadata.ts`** with an `OG_DEFAULTS` constant, spread into
  each page's `openGraph` override. Necessary because Next 14 replaces the
  `openGraph` field wholesale on merge rather than merging its fields.
- **`Accordion` a11y improvements**: added `aria-controls` linking button
  to content (using React `useId()`), `role="region"` on content,
  `aria-hidden` on the decorative chevron, and a configurable `label` prop
  for screen reader announcement. New Phase 2 callers (VerifuxSections,
  CaseStudy Process notes) pass meaningful labels.
- **No visible change to the site's motion, design system, or layout.**
  Phase 3 was scoped to AIX + a11y after finding no defects that warranted
  general polish; broad "polish everything" is the phase where scope
  creep lives.

## 2026-07-29, later (Phase 2 of strategic repositioning: /services, /why-verifux, case-study depth schema, trust-strip fix)

- **New `/services` route** (`app/services/page.tsx`, `lib/content/services.ts`,
  `components/designerama/{ServicesHero,ServicesList,ServicesCta}.tsx`).
  Five transformation-framed engagement tiers (Systems Diagnosis,
  Diagnosis-Led Redesign, AI Product Strategy, Fractional Product Direction,
  MVP Validation), each naming who it's for and what changes, no deliverable
  lists. No pricing shown yet.
- **New internal `/why-verifux` route**, a Problem → Diagnosis → Framework →
  Method → Evidence → Solution explainer (`app/why-verifux/page.tsx`,
  `lib/content/verifux.ts`, `components/designerama/{VerifuxHero,VerifuxSections,VerifuxCta}.tsx`),
  ending in an external CTA to the live product. Deliberately not at
  `/verifux`, see DECISIONS.md for the deploy-collision reasoning.
- **Verifux's framework facts single-sourced.** `lib/content/verifux.ts`'s
  `pillars` export is now the only place MX/BX/AIX/DX checkpoint copy is
  defined; the homepage no longer duplicates it.
- **Homepage "What we diagnose" trimmed from an accordion with four
  checkpoint cards to a static teaser** with a "Read the full framework"
  link to `/why-verifux`. `CheckpointStrip.tsx` simplified accordingly.
- **Fixed a second dead-link bug**: the Designerama nav logo's home link was
  a hardcoded `#top` anchor, broken from any page but `/`. Now `next/link`
  to `/`.
- **"Blog" removed from Designerama's primary nav and footer**, "Services"
  and the internal Verifux link added in its place.
- **`CaseStudyData` extended with optional depth fields**: `constraints`,
  `alternativesConsidered`, `researchMethod`, `lessonsLearned`
  (`lib/content/work.ts`), rendered via a new guarded, Accordion-wrapped
  block in `components/portfolio/CaseStudy.tsx`. Renders nothing on all six
  existing case studies until real content is supplied per study.
- **Standard Bank and Telkom removed from the portfolio trust strip**
  (`lib/content/portfolio.ts`), neither had a case study behind it.
- **`app/sitemap.ts` updated** with `/services` and `/why-verifux`.
- **`designerama-design-system.html` corrected**: the accordion default-state
  table and framework-facts explainer were stale even before this session
  and are now current.

## 2026-07-29 (Phase 1 of strategic repositioning: homepage copy, numbering, nav/footer fixes)

- **Homepage "What we diagnose" section rewritten to lead with consequence
  before taxonomy.** Previously opened straight into "Verifux runs a
  54-checkpoint audit across 9 pillars..."; now opens with what a typical
  audit misses (persuasion vs. manipulation, AI-agent legibility) before
  stating the MX/BX/AIX/54/9 facts. Facts themselves unchanged.
- **"Why diagnosis matters" repurposed from a third restatement of the core
  thesis into a forward-pointing bridge.** Body rewritten to point at what
  happens next rather than re-argue the same point a third time; added a
  `cta` field ("Start with a diagnosis" → `/#cta`) rendered as a new link
  inside the section's existing accordion body.
- **Homepage section eyebrow numbering fixed to run 01 to 06 sequentially.**
  Previously "Why diagnosis matters" and "About" carried no number while the
  other four did. Renumbered: 01 Diagnose, 02 How it works, 03 Why diagnosis
  matters, 04 Selected work, 05 About, 06 Start here.
- **Footer copyright year fixed and made self-correcting.** Was hardcoded
  "© 2027" on both Designerama and Portfolio footers. Now computed as
  `new Date().getFullYear()` at build time in both `Footer.tsx` components;
  content files hold only the trailing text.
- **Fixed a real dead anchor**: Portfolio nav's "Approach" link (`#approach`)
  pointed at `Method.tsx`, which had no matching `id`. Added
  `id="approach"` to that section.
- **Nav/footer internal links made path-absolute and switched to
  `next/link`**, prep for the next phase. `lib/content/designerama.ts`'s
  `nav.links`, `nav.cta`, and `footer.links` changed `#work`/`#about`/`#cta`
  to `/#work`/`/#about`/`/#cta`; `components/designerama/Nav.tsx` and
  `Footer.tsx` now render internal links via `next/link`. No visible change
  today, prevents dead in-page links once a second Designerama route (e.g. a
  future `/services`) exists and reuses the same shared `Nav`/`Footer`.
- This is Phase 1 of a larger strategic repositioning initiative; see
  `DECISIONS.md` for the full reasoning and the roadmap reference.

## 2026-07-21 (corrections: GEDA/JoziBond images, accordion closed, chevrons removed)

- **Updated the GEDA and JoziBond legacy images** (the item flagged blocked
  in the entry below). The source files were in `website_old/Projects_Images/`
  all along, not the Portfolio source folder: GEDA = `5_1.jpg` (the black
  folder corner with the GEDA logo), JoziBond = `11_3.jpg` (the JoziBond
  "The BIG Bonsela" card). Both already web-sized (~1110px, ~90-110KB) so
  copied straight into `public/images/work/legacy/geda.jpg` and
  `jozibond.jpg`. Deliberately did NOT use `5_5.jpg`, which shows a GEDA
  business card with a real person's name and phone number, per the
  standing rule to keep personal data out of case-study media.
- **"How I work" (Method) accordion is now closed by default**
  (`defaultOpen={false}`). The previous entry set it open; Kishan clarified
  he meant closed.
- **Removed the left/right chevron buttons from the carousels.** They were
  added as a drag-bar aid while the horizontal-scroll interaction was still
  being sorted; now that the draggable accent bar works reliably, the
  chevrons are redundant. Reverted the `ChevronButton` component, the
  `atStart`/`atEnd` state, and `scrollByTrack`. The draggable bar (plus
  native trackpad/shift-wheel) is the scroll control again.

## 2026-07-21 (hover-only affordances, How-I-work accordion, tile tags, legacy links, footer)

- **Magnify and scroll-arrow buttons on carousel cards and prototype
  frames are now hover-only.** They start at `opacity-0` and fade in via
  `group-hover:opacity-100` (plus `focus-visible:opacity-100` for keyboard
  users), each card/frame wrapper gaining a `group` class. Glass styling
  (`bg-bg/85` + `backdrop-blur-sm`) kept. Only the relevant up/down arrow
  shows (already conditional on scroll position); now it's also gated on
  hover. On touch devices, where there's no hover, the buttons stay
  reachable via the arrow buttons' own tap targets appearing once tapped
  into, and zoom via the lightbox.
- **Converted the Portfolio "How I work" (Method) section to the shared
  `Accordion`, default open**, matching the Designerama-side WorkList and
  Process accordions, so the collapse chevron and interaction are
  consistent across both brands.
- **Removed date ranges from the case-study tile tags** on the Portfolio
  work grid (they read as dated/CV-like). Replaced each with a more
  relevant descriptor: SuperSport and DStv TV Guide → "MultiChoice
  Group", bidorbuy → "E-commerce & auctions", FNB → "Banking". The full
  dates still live in each case study's own eyebrow and meta block, just
  not on the grid tiles.
- **Earlier-work (legacy) images now link to
  www.designerama.co.za/visual**, the old portfolio site, opening in a
  new tab. These are shown as record, not case studies, so the link
  points to the archive rather than a dedicated page.
- **Footer copyright updated to include "All rights reserved"**:
  "© 2027 Designerama. Kishan Rama. All rights reserved." (The
  Designerama-side footer already carried an all-rights-reserved line.)
- **NOT done, blocked on assets**: updating the GEDA and JoziBond legacy
  images. Kishan shared new versions in the chat, but the image files
  couldn't be located on disk (not in the Portfolio source folder,
  Downloads, or session temp). Flagged for Kishan to provide the file
  path; the current `geda.jpg` / `jozibond.jpg` are unchanged.

## 2026-07-21 (restore vertical scroll, add chevrons, correct the scroll-trap fix)

- **Reverted the wheel-forwarding fix from earlier today.** It solved the
  page-scroll-trap complaint, but at a real cost Kishan flagged
  immediately: it also killed each carousel card's own vertical scroll
  (hovering + wheel no longer revealed the rest of a tall image at all,
  since every wheel tick was unconditionally redirected to the page).
  Removed the native `wheel` listeners and `overscroll-contain` fix from
  `ImageCarousel` and `PrototypeViewer` entirely.
- **Replaced with the correct, standard fix: allow scroll chaining.**
  `overscroll-contain` was blocking the browser's own default behavior of
  chaining a scroll to the parent once a nested scrollable element's
  bounds are reached. Simply removing `overscroll-contain` (leaving the
  CSS default, `overscroll-behavior: auto`) gets both properties for
  free, with no JS: a wheel over a card scrolls the card first (so
  vertical scroll-to-see-more-of-the-image still works), and once that
  card's own scroll is exhausted, the same gesture chains naturally to
  the page (so hovering a card never permanently traps page scroll).
  This is what should have been reached for the first time; the earlier
  wheel-interception approach was solving the right problem with the
  wrong tool.
- **Added left/right chevron buttons flanking each carousel's draggable
  accent bar**, matching the accordion's chevron button style (bordered
  circle, `border-line`, `hover:border-accent`) rather than the glass/blur
  style used elsewhere, per Kishan's ask. Each click pages the track by
  80% of its visible width with a smooth scroll, and dims/disables at
  the start or end of the track.

## 2026-07-21 (remove drag-to-scroll on cards, draggable scrub bar, fix page-scroll trap)

- **Removed the custom pointer drag-to-scroll on carousel cards entirely.**
  Despite the earlier fixes today, Kishan reported it still felt broken.
  Rather than continue chasing edge cases in a hand-rolled drag
  implementation that competed with each card's own vertical scroll and
  with the page's scroll for the same pointer, removed it outright. The
  carousel now scrolls via native `overflow-x` (trackpad swipe,
  shift+wheel) plus the accent bar below it, deliberately simpler.
- **Made the red accent progress bar itself draggable**, the new primary
  way to scroll a carousel with a mouse. Click-drag anywhere on the bar
  (a taller invisible hit area around the thin visible line, for a
  comfortable grab target) jumps and then tracks the carousel's
  `scrollLeft` proportionally to the drag position.
- **Fixed the real bug behind "can't scroll the page over images."** Each
  carousel card (and vertical `PrototypeViewer` frames) has its own
  internal vertical scroll, to see the rest of a tall image. Since that
  scroll shares the page's own vertical axis, a mouse-wheel scroll
  starting over a card would scroll the card first and only chain to the
  page once the card's own scroll was exhausted, exactly what Kishan
  described: "you have to move your mouse to the side where there's no
  images to continue scrolling the page." Fixed by intercepting wheel
  events on each card/frame and always forwarding them to the page
  instead (`window.scrollBy`), so hovering a card never traps page
  scroll; the card's own vertical scroll is now reachable only via the
  up/down glass arrow buttons or the lightbox.
- **Found and fixed why the wheel-forwarding fix didn't work on the first
  attempt**: React's `onWheel` prop is registered as a passive listener
  internally, so calling `e.preventDefault()` inside it silently does
  nothing. Switched to a real native `addEventListener("wheel", ...,
  { passive: false })` via `useEffect`, the only way to actually intercept
  and redirect a wheel event in React. See `docs/DECISIONS.md`.
- Also hit the identical smooth-scroll-fights-direct-writes bug from
  earlier today, this time on the wheel-forwarding call itself (rapid
  wheel ticks each queuing a smooth-scroll target before the last one
  finished). Fixed by passing `behavior: "instant"` explicitly on the
  forwarded `scrollBy` call.

## 2026-07-21 (DStv Rewards rebuild, real drag-scroll bug fix, copy correction)

- Rebuilt DStv Rewards, the sixth and final case study in this rebuild pass.
  Situation: 5-image carousel (`rewards1` to `rewards5`, the Rewards
  dashboard, challenge cards before/after accepting, rewards history, and
  the Upgrade & Earn Challenge detail view) plus a secondary
  `PrototypeViewer` (horizontal) showing `rewards-app1`, a wide montage of
  the DStv app's Reconnect Challenge flow. Approach: 5-image carousel
  (`rewards6` to `rewards10`, the same dashboard/history views from the
  Reconnect and Showmax challenge angle). All 11 source images
  (2732-6376px originals) resized to 1920px wide via ffmpeg, cutting page
  weight substantially, directly addressing Kishan's report that images
  were slow to load on localhost.
- **Corrected a real scope overclaim in the copy.** The previous version
  said "I designed the rewards experience end to end: reward discovery,
  redemption, and an account/rewards-history view," implying ownership of
  the whole DStv Rewards program. Kishan corrected this: DStv Rewards
  already existed: he designed two specific gamified challenge campaigns
  on top of it (Upgrade & Earn, Reconnect), used to promote package
  upgrades and service reconnections. Rewrote headline, intro, situation,
  approach and outcome copy to reflect this narrower, accurate scope.
- **Found and fixed a real, previously undiagnosed bug behind the "drag
  doesn't work over images" complaint.** The carousel track had
  `scroll-smooth` (`scroll-behavior: smooth`) in its className, the exact
  element `handlePointerMove` writes `el.scrollLeft` to directly on every
  mouse-move during a drag. With that CSS property set, each rapid
  `scrollLeft` write during a real drag gesture triggers the browser's
  smooth-scroll animation instead of an instant jump, so successive
  writes fight the still-running animation from the previous one,
  producing a sluggish, seemingly unresponsive drag. Removed the class;
  the arrow-button scrolls already pass `behavior: "smooth"` explicitly
  per call via `scrollBy()`, so they're unaffected. Verified via direct
  `scrollLeft` measurement across two consecutive real drags on the live
  page: 0 to 124.5px, then 124.5 to 462.5px, tracking the drag distance
  cleanly with no lag or fighting.

## 2026-07-21 (drag-scroll conflict fix, glass scroll arrows, GOtv copy line)

- Fixed the horizontal drag-to-scroll gesture on `ImageCarousel`: the
  browser's native image-drag ghost was hijacking the pointer whenever
  a drag started on top of an `<img>` instead of the gap between cards,
  making it feel like only the narrow gaps were draggable. Added
  `e.preventDefault()` in the track's `onPointerDown` for mouse
  pointers, the standard fix for this interaction, confirmed firing via
  a synthetic pointerdown dispatch during verification.
- Added `scrollbar-hide` to each `ImageCarousel` card's inner vertical
  scroll wrapper (was already on the outer horizontal track, but not
  the per-card vertical one), and replaced the visible native scrollbar
  with small glass-effect up/down arrow buttons matching the existing
  magnify button's style. Same treatment applied to `PrototypeViewer`
  for both vertical and horizontal orientations (up/down or left/right
  depending on scroll axis).
- Root-caused why the new scroll arrows sometimes failed to appear:
  `onLoad` alone misses the layout reflow when an image's placeholder
  aspect ratio (from its declared `width`/`height`) gets replaced by its
  real decoded ratio, especially for cached images where the native
  `load` event can fire before React attaches the handler. Fixed by
  adding a `ResizeObserver` directly on the `<img>` DOM node (via a new
  `imgRef`, confirmed `next/image` forwards refs correctly in this
  Next 14.2.18 version) so the scroll-state check reruns whenever the
  image's actual rendered box changes size, independent of `onLoad`
  timing.
- Fixed a real bug in the same file: cards without an explicit
  per-image `width`/`height` fell back to `cropRatio`'s numbers (e.g.
  `[4,3]`) as literal pixel dimensions, rendering `<img width="4"
  height="3">`. Fallback is now a fixed sensible default (1920x1241),
  decoupled from the box's crop ratio.
- Added the TV Guide line to GOtv's approach copy (flagged as a gap in
  the previous entry below; Kishan confirmed it should be added):
  "...a TV Guide with a full channel schedule and live-events filter,
  and a country-aware sign-in flow..."

## 2026-07-21 (GOtv case study rebuild, carousel min-width)

- Rebuilt GOtv's media sections with the same four-slot pattern as
  SuperSport: situation carousel (`gotv1.jpg` through `gotv5.jpg`, the
  Get GOtv marketing/package/discovery pages) plus a secondary
  `PrototypeViewer` block below it (`gotv-guide1.jpg`, the TV Guide
  schedule grid, vertical orientation since it's a tall image, not
  wide); approach carousel (`gotv-ss1.jpg` through `gotv-ss6.jpg`, the
  MyGOtv account dashboard, subscription management, and billing
  screens). Deleted the four now-orphaned old placeholder images
  (`discovery.png`, `signin.png`, `payments.png`, `homepage.png`);
  kept `dashboard.png` since it's still used as the work-grid preview
  thumbnail, a separate reference from the case-study body.
- Added a `min-w-[200px] sm:min-w-[260px] lg:min-w-[300px]` floor to
  `ImageCarousel`'s card sizing. GOtv 1-5 are extremely tall (~0.24:1,
  a 2732x12368 source), which without a width floor would compute a
  card as narrow as ~55px at the fixed card height, an unusably thin
  sliver even though the full-width-plus-scroll fix from earlier today
  was working exactly as designed. The floor doesn't affect any
  existing carousel (DStv, FNB, bidorbuy, SuperSport all already
  produce wider cards than the floor from their own aspect ratios).
- Flagged a copy gap rather than silently rewriting: `gotv-guide1.jpg`
  shows a full TV Guide feature (channel schedule grid, date picker,
  live events filter) that isn't mentioned anywhere in the existing
  situation/approach/outcome copy, which only describes "dashboard,
  discovery, sign-in, payments and package selection." Surfaced to
  Kishan for a decision rather than assumed.

## 2026-07-21 (carousel full-width fix, magnify icon, mobile back link)

- Fixed a real layout bug in `ImageCarousel.tsx` affecting every case
  study using `cropRatio` (bidorbuy, SuperSport) or a per-image forced
  frame: each card's `<Image>` was sized `h-full w-auto object-cover`,
  which computes width from the image's own intrinsic aspect ratio
  (from its `width`/`height` props), not from the card's actual frame
  shape. For extreme mismatches (e.g. a 0.27:1 tall screenshot forced
  into a 16:9 frame) this rendered a narrow strip with a large blank gap
  down one side instead of filling the frame. Redesigned the interaction
  instead of patching the symptom: each card now wraps its image in an
  `overflow-y-auto` region, the image renders at `w-full h-auto` (always
  fills the frame's full width edge to edge), and if the image is taller
  than the frame, the rest is reachable via vertical scroll inside that
  card, with a bottom fade hint. This also unified DStv/FNB (which
  happened to not hit the bug, since their frame ratio always matched
  the image) onto the same interaction model as bidorbuy/SuperSport.
- Replaced the "Click to view full size" hover-text hint with a small
  magnify-icon button, bottom-right, on every carousel card and both
  `PrototypeViewer` orientations. Icon is always visible (not
  hover-only), since hover doesn't exist on touch devices. For
  `ImageCarousel`, zoom is now triggered only by this button (previously
  whole-card click, which was ambiguous against the new per-card
  vertical scroll and the outer horizontal drag). `PrototypeViewer`
  keeps its existing whole-frame click-to-zoom, just with the icon
  swapped in for the text hint.
- Fixed Portfolio's mobile nav: the "← Back to work" link on case study
  pages was `hidden sm:inline`, invisible below the `sm` breakpoint and
  reachable only via the hamburger menu's secondary links, an extra tap
  Kishan didn't want. Now always visible in the persistent top bar.

## 2026-07-20 (SuperSport case study rebuild, four-slot media pattern)

- Rebuilt SuperSport's media sections with a new four-slot pattern, one
  more layer than the previous two-slot case studies. Situation section:
  a 6-image carousel (`ss-web0.jpg` through `ss-web5.jpg`, SuperSport.com
  homepage and article pages) with a second block directly below it, a
  single wide mobile-screens montage (`ss-mobile1.jpg`) in a new
  horizontal-scroll-with-zoom viewer. Approach section: the same
  pattern, a 6-image carousel (`ss01.jpg` through `ss06.jpg`, homepage
  and Match Center states) plus a second block below, a single very wide
  strategy-deck panorama (`ss07.jpg`, 20116px original width) in the
  same horizontal viewer.
- Added `situationSecondary` / `approachSecondary` to `CaseStudyData`
  (a `SecondaryMedia` object: images, media mode, crop ratio,
  orientation) so a case study section can stack two independent media
  blocks instead of one. `CaseStudy.tsx` renders the secondary block
  directly below the primary one, no extra heading or border, just an
  `mt-6` gap, since it's framed as more of the same project rather than
  a new section.
- Generalized `PrototypeViewer.tsx` with an `orientation` prop
  ("vertical", the existing DStv TV Guide prototype behaviour, or
  "horizontal"). Horizontal mode scrolls sideways instead of down, sizes
  the image to the container's full height instead of full width, and
  moves the "more to see" fade gradient to the trailing edge. Generalized
  `Lightbox.tsx` in parallel with a `wide` prop (alongside the existing
  `tall`), letting the zoomed view scroll horizontally at full source
  height for these panoramas instead of being squeezed to fit the
  screen.
- SS07 turned out to be a real strategy-deck slide (Objective, Approach:
  Behavioural Economics, Choice Architecture, EAST Framework, Live
  Streaming mockups), directly evidencing the case study's existing
  "nudge theory," "OneBox," and "choice architecture" copy. Confirmed
  by reading the actual file before writing alt text, same discipline as
  the prior three passes.
- Fixed a real bug found while verifying: `PrototypeViewer`'s `Image`
  didn't set `loading="eager"` (unlike `ImageCarousel`, which already
  had it from the DStv pass), so the two horizontal viewers silently
  never loaded until scrolled into view, and the embedded verification
  browser's programmatic scroll doesn't reliably trigger native lazy
  load. Added `loading="eager"` to match.

## 2026-07-20 (bidorbuy case study rebuild, factual corrections)

- Rebuilt bidorbuy's media sections with the carousel pattern: top slot
  is the original pre-redesign bidorbuy.co.za (6 images, `bob5.jpg`
  through `bob10.jpg`), bottom slot is the current live Bob Shop
  rebrand (4 images, `bob1.jpg` through `bob4.jpg`). Deleted the old
  single-image `bobshop-home-today.jpg` / `bobshop-sell-today.jpg`
  placeholders (unreferenced now).
- Added a `cropRatio` option to `ImageCarousel.tsx`. Bidorbuy's 10
  source images span very inconsistent aspect ratios (0.96:1 portrait
  to 1.82:1 wide), so per-image sizing (the FNB approach) would have
  made cards bounce around in width. `cropRatio` forces every card in
  a carousel to a shared ratio via `object-cover` (top slot 4:3, bottom
  slot 16:9), cropping outliers, paired with a new click-to-zoom
  affordance (reused `Lightbox.tsx`) so the full uncropped image is
  always one click away. Distinguishes a genuine click from the end of
  a drag via pointer-move distance, so dragging the carousel doesn't
  accidentally trigger the zoom.
- Blurred four lines of personal information (name, location, email,
  user ID) in `bob2.jpg`, a screenshot of Kishan's own logged-in Bob
  Shop account page, via an `ffmpeg` crop + `boxblur` + overlay, at his
  explicit request rather than cropping the image out or publishing as-is.
- Corrected FNB's Digital Wiki copy: "I conceived and built" to "I
  helped build," per Kishan's correction that he contributed to it
  rather than originating it.
- Corrected DStv TV Guide's dates from "2017 to 2018" to "2025"
  (tag, eyebrow, and meta Duration), per Kishan's explicit instruction.
  This settles the discrepancy flagged in the previous DStv TV Guide
  pass, where the slide deck's own 2025 date conflicted with the case
  study's original 2017-2018 meta.

## 2026-07-20 (proof row removed, FNB case study rebuild)

- Removed the proof/stats row (the "5 / 2 / 2017 to 18" style numbers
  block) from every case study: the `<RevealGroup>` render block in
  `CaseStudy.tsx`, the `proof` field from `CaseStudyData`, and all 6 case
  studies' data in `work.ts` (supersport, gotv, bidorbuy, fnb,
  dstv-tv-guide, dstv-rewards). Redundant with the numbers already in
  each outcome paragraph.
- Removed the carousel's left/right edge fade gradients (`ImageCarousel.tsx`)
  per explicit dislike of the "white masking," and reduced the
  prototype viewer's bottom fade from 80px full-opacity to 32px at 70%.
- Aligned DStv TV Guide's headline and intro with the new mobile-feed
  framing (`"Turning a static schedule grid into a personalised
  discovery feed"`), dropping the old "lean-back and lean-forward"
  connected-TV language that no longer matched the situation/approach
  copy from the previous pass.
- Generalized `ImageCarousel.tsx` to take real per-image `width`/`height`
  instead of a hardcoded 1920x1241 (DStv screenshot) aspect ratio, so it
  can be reused for case studies with differently-proportioned source
  images without distortion or unwanted cropping.
- Rebuilt FNB Digital Banking's media sections with the same carousel
  pattern as DStv TV Guide: top slot is a 4-image carousel (FNB Private
  Clients, Savings Pocket, Channel Islands, Call Deposit, showing the
  redesigned pattern live in Namibia), bottom slot is a second 4-image
  carousel (Save + Invest, Call Deposit Account, Home Loans, Premier
  Banking, showing the pattern live in Ghana and Botswana). Replaced the
  old single-image `savings-pocket-today.jpg` / `channel-islands-today.jpg`
  placeholders (deleted, now unreferenced) with 8 real screenshots
  (`fnb1.jpg` through `fnb8.jpg`), resized to 1920px wide and recompressed
  via `ffmpeg` (sips's JPEG quality flag proved ineffective, files stayed
  1.6 to 2.6MB; ffmpeg got them to 90 to 260KB each at equivalent quality).

## 2026-07-20 (DStv TV Guide case study rebuild)

- Built the first "selected work" media upgrade: DStv TV Guide's top media
  slot is now a horizontal drag/swipe carousel (`ImageCarousel.tsx`,
  `components/shared/`) through 9 real presentation slides (tvg1 through
  tvg9), replacing the old single static overview image. Pattern is a
  native `overflow-x` scroll-snap track with peeking cards, no arrow
  buttons, a thumb-style scrub bar, and a fading "Drag to explore" hint,
  modelled on vucko.co/projects and TFTL's case-study galleries per the
  design-remix skill.
- Bottom media slot is a scrollable, click-to-zoom prototype viewer
  (`PrototypeViewer.tsx` + `Lightbox.tsx`) for the full tvgPrototype
  image, vertical scroll inside the frame, click for a fullscreen
  lightbox with its own vertical scroll.
- Fixed a real image-order bug: slides were reversed and mislabeled
  because captions were guessed from pasted screenshots rather than the
  actual tvg1 through tvg9 files. Read each file directly, confirmed the
  real narrative order (cover, DStv Discover, My Feed, Linear View,
  Search & Voice, Proactive Planner, Spotlight Card, Sport Hub,
  Conclusion), and rewrote alt text and the situation/approach/outcome
  case-study copy to match what the slides actually show, avoiding the
  original copy's overclaimed shipped-outcome language since the deck
  itself frames results as projected/intended, not measured.
- Removed the underlying cause of "images not displaying": the first
  carousel attempt used Next Image's `fill` prop inside a Framer Motion
  percentage-width track, which raced with layout measurement on mount.
  Rebuilt with fixed intrinsic image dimensions and native scroll instead.
- Removed the proof/stats row (the "5 / 2 / 2017 to 18" style numbers
  block) from the shared `CaseStudy.tsx` template entirely, including the
  `proof` field from `CaseStudyData` and all 6 case studies' data in
  `work.ts`. Was redundant with the numbers already in the outcome copy.
- Removed the left/right edge fade gradients from the carousel (user
  didn't like the white masking) and drastically reduced the bottom fade
  on the prototype viewer (80px full-opacity to 32px at 70%).

## 2026-07-20 (menu cleanup)

- Removed label chips/tags from both mobile menus (were
  "Diagnosis before design" etc.).
- Removed ghost wordmarks from both menus ("DESIGNERAMA" and
  "KISHAN RAMA").
- Converted secondary links (Portfolio/Designerama cross-links) to
  centered pill buttons with `rounded-pill border` for clearer affordance.
- Cleaned up the `ghost` prop usage in MobileMenu (still accepted but
  no longer passed by either Nav).

## 2026-07-17 (later, design-remix pass)

- Upgraded the mobile menu from a slide-down dropdown to a TFTL-inspired
  (thefirstthelast.agency) full-screen takeover: shared
  `components/shared/MobileMenu.tsx` used by both Navs — centered
  display-type links with stagger reveal, underlined CTA, label chips,
  secondary links, ghost wordmark, body scroll lock. Fixed a real bug
  where tapping a #section link left the page unscrolled because the
  scroll lock was still on during hash navigation.
- Added slow ambient drift (two accent blobs, 26s/32s loops) behind the
  Why Diagnosis Matters block, and flipped that accordion closed by
  default (reverses the 2026-07-16 default; explicit request).
- Added a 9s idle breathing float to the portfolio hero portrait,
  composed with its existing scroll parallax. Reduced motion respected
  across all of the above.

## 2026-07-17

- Added a working mobile hamburger menu to both `Nav.tsx` components
  (Designerama and Portfolio) — previously nav links/CTA just vanished
  below `md` with no replacement. Added `onClick` support to
  `components/shared/Button.tsx` to support this.
- Moved the FNB/bidorbuy "platform today" screenshots from a standalone
  section into the existing situation/approach placeholder slots, each
  with a small caption. Diagnosed (and ruled out) a suspected image-load
  bug — it was `loading="lazy"` plus an out-of-viewport JS check, not a
  real defect.
- Deploy target switched from `designerama.co.za/new` to the live root
  (`www.designerama.co.za`) — no code changes needed, just building
  without `NEXT_PUBLIC_BASE_PATH`.
- Removed Portfolio's Stats section (26+/26-30M/40%/CUA), deleted
  `Stats.tsx` and the `stats` content export.
- Made the Portfolio Verifux Spotlight card a real link to
  `https://www.designerama.co.za/verifux`.
- Reduced the Designerama footer logo ~60% (36px → 14px height).
- Added conference speaking content sourced from the real CV: a new
  Portfolio "Speaking" section (`components/portfolio/Speaking.tsx`), a
  nav link, a hero sub-copy mention, and a Designerama About credential.
- Cleaned up repo root: removed stale `designerama-static/` extracted
  folder, `.DS_Store`, `tsconfig.tsbuildinfo` (none git-tracked).
  Rebuilt and repackaged `designerama-static.zip` fresh for shipping.

## 2026-07-16

- Removed the DStv Now case study (`slug: "dstv"`) entirely from
  `lib/content/work.ts` — was already unfeatured, now the whole entry
  (and its `/portfolio/dstv` route) is gone. Confirmed via a clean build
  (13 routes, was 14) and a 404 on the old route. Career-history mentions
  of "DStv Now" as an employer/role elsewhere in `arc`/case-study prose
  were left alone, only the dedicated case-study card and route were removed.
- Flipped the Designerama home accordion defaults: Diagnose (01) and How
  It Works (02) now default **closed**; Why Diagnosis Matters now defaults
  **open**. Selected Work (03) stays open, unchanged. Updated the "Default
  open state per section" table in `designerama-design-system.html` to match.
- Ran a full taste-arbitrage copy audit (see `taste-arbitrage-pivot` memory
  and the "Taste-arbitrage copy audit, pass two" entry in DECISIONS.md) —
  rewrote four sections that led with spec/feature lists instead of the
  diagnosis, across `designerama.ts`, `portfolio.ts`, and five case-study
  intros in `work.ts`. Also fixed a real location-rule violation in
  bidorbuy's old intro. SuperSport and DStv Rewards case studies were left
  untouched, both still asset-blocked.
- Both passes verified with a clean `npm run build` and a static export
  rebuild for the `/new` test path, re-zipped for upload.

## 2026-07-15

- Added `designerama-design-system.html` — a self-hosted, framework-free
  living style guide covering both brand contexts (Designerama dark,
  Portfolio light), mirroring the structure of Verifux's own design system
  file. Every value documented is pulled from the real source
  (`app/globals.css`, `tailwind.config.ts`, `RevealOnScroll.tsx`,
  `useMagnetic.ts`, `usePointerGlow.ts`) rather than approximated. Covers
  brand/logo, colour, typography, spacing, radius, motion, buttons, cards
  and hover glow, the accordion pattern, navigation, index rows, ambient
  background effects, the MX/BX/AIX/DX framework, voice and copy rules, and
  responsive behaviour. Verified interactive (accordion toggle, swatch
  copy-to-clipboard, active-nav-on-scroll) in the browser with zero console
  errors.
- Activated GA4 analytics with Kishan's real Measurement ID (`G-3C5292GLX7`),
  baked in as the default in `components/shared/GoogleAnalytics.tsx` rather
  than requiring an env var — confirmed firing correctly in the browser
  (gtag `config` call and `gtm.load` event both verified).
- Restored the Verifux Spotlight section on Portfolio (with its cursor-glow
  hover treatment) after an earlier commit removed it — removed the
  now-redundant Verifux tile from Selected Work instead, per instruction to
  keep the dedicated section.
- Reverted "26 to 30 million" back to the compact "26-30M" notation across
  SuperSport's reach figures, per explicit preference for the hyphenated
  range form.
- Replaced the legacy work images (JoziBond, GEDA, Coca-Cola) with the real
  source scans from `website_old/Projects_Images/` (`11_2.jpg`, `5_4.jpg`,
  `9_2.jpg`), replacing earlier placeholder crops.
- Audited `website_old/` for anything worth carrying into the new site.
  Nothing needed copying as-is: `robots.txt` there was blocking all search
  engines (`Disallow: /`, contradicting its own page-level `index, follow`
  meta tag), `license.txt`/`readme.html` are stock WordPress boilerplate,
  and a `3sPMN7Xp7jVwL5e62LRmJDYIe1Y.txt` file was a Google-verification-
  looking name that turned out to be a defunct Alexa site-verification tag
  (Alexa shut down in 2022). The site's Google Analytics snippet
  (`UA-18944179-2`, using the old `ga.js` loader) is also dead — Universal
  Analytics stopped collecting data entirely on 2023-07-01.
- Added proper site fundamentals the new build was missing: `public/robots.txt`
  (crawlable, points to the sitemap), `app/sitemap.ts` (auto-generated from
  `lib/content/work.ts`, no manual maintenance), `app/icon.png` (the square
  red logo-mark badge, picked up automatically by Next's icon convention),
  and a `GoogleAnalytics` component scaffolded for GA4 (inactive until a real
  Measurement ID is supplied — see PROJECT-STATUS.md's Open/pending section).
- Fixed a stale dev server (port 3000 was occupied by a leftover process from
  earlier static-export testing on ports 4173/4174). Killed and restarted
  clean.
- Cleaned up the project root: removed `.DS_Store`, a stale unzipped `new/`
  test directory, and a stale duplicate `new.zip` — both superseded by the
  current `out/` export and `designerama-static.zip`. Added `*.zip` and
  `/new/` to `.gitignore` to stop this recurring.
- Added `docs/` (this folder) and a root `README.md` pointer, plus durable
  project memory, per request to keep an ongoing record of project state,
  decisions, and how to pick the work back up.
- Designerama home page: wrapped the Diagnose (01), How It Works (02), and
  Selected Work (03) sections in a collapsible accordion pattern
  (`components/shared/Accordion.tsx`) with a chevron toggle top-right of each
  section, default open. "Why diagnosis matters" got the same treatment but
  defaults **closed**.
- Removed the redundant 26+/54/0 stats row from "Why diagnosis matters"
  (duplicated the About section's own stats).
- MX / BX / AIX / DX checkpoint headings enlarged and given wider letter
  spacing for legibility (was competing too closely in size with body copy).
- Added an "About" eyebrow + heading to the About section (previously had
  neither).
- Footer copyright line updated to "© 2027 Designerama. All rights
  reserved." plus a contact-email line.
- Lightened all dark-mode grey text tokens (`--ink-dim`, `--ink-muted`) and
  the Designerama nav link color — caught and fixed a real bug where
  `text-ink/75`-style Tailwind opacity modifiers were silently no-op-ing on
  this project's custom color tokens (see DECISIONS.md).
- Removed the Verifux Spotlight section entirely from the Portfolio page
  (component deleted, not just unmounted) and repointed the Portfolio work
  grid's Verifux tile to link externally to the live `designerama.co.za/verifux`
  site instead of the now-dead internal anchor.
- Corrected Verifux's framework copy sitewide from a guessed "8 pillars / 48
  checkpoints / UX-DX-MX-AIX" to the verified real framework: **MX / BX /
  AIX triad, 54 checkpoints across 9 pillars**, with **DX** as a separate
  optional craft score. Verified by reading
  `/Users/kishanrama/Documents/Verifux/heuristics.js` directly. Full
  reasoning in DECISIONS.md.
- Built a static-export pipeline (`npm run export`) alongside the existing
  dev/build flow, with `NEXT_PUBLIC_BASE_PATH` support for subpath test
  deploys. Discovered and fixed a Next.js 14.2.18 gap where `next/image`
  doesn't reliably prefix `basePath` onto hardcoded image sources — added
  `lib/basePath.ts` and wired it through every hardcoded image path.
  Delivered as `designerama-static.zip`, tested at `designerama.co.za/new`.

## Earlier session — copy/typography/interaction batch

- Removed all em/en dashes from copy across content files and components.
- Restructured the Designerama nav: dropped the Johannesburg clock and the
  "Diagnose" link, added "Portfolio" + a "Get in touch" CTA button on the
  right, mirroring the Portfolio nav's pattern.
- Removed the radial white-flash gradient from solid buttons — flat accent
  colour throughout, both brands.
- Reworked Designerama's Diagnose/Process/Why-It-Matters copy to foreground
  design thinking, behavioural science, systems thinking, and product
  management language (was leaning too hard on a "slide deck vs. shipped"
  framing).
- Portfolio hero: dropped the "26 years / 26–30M users" figure from the
  eyebrow row, added behavioural science and business management as named
  disciplines in the eyebrow and sub-copy. Tightened the hero portrait crop
  around the hair/face and dropped its opacity.
- Portfolio "How I Work" (Method) section fused with a design-thinking
  vocabulary (empathise, define/reframe, ideate/prototype, test/ship).
- Verifux Spotlight card (before it was removed entirely, see 2026-07-15
  above) got a brand-tinted cursor-tracked hover gradient.
- Removed "DStv Now" from the Portfolio work grid per explicit instruction
  (its case study route still exists but isn't featured/linked from the grid).
- Fixed LegacyWork images showing letterboxed black bars — cropped/scaled to
  fill the frame.
- Increased body-copy font size, leading, and letter-spacing across
  Designerama to match Verifux's more generous typographic scale (the hero
  paragraph was already right; the rest of the page's body copy wasn't).

## Earlier session — Designerama visual identity batch

- Designerama switched from a light theme to a dedicated dark theme
  (`[data-brand="designerama"]` tokens in `app/globals.css`); Portfolio
  stayed light. No theme toggle — see DECISIONS.md.
- Added the diagonal multi-color stripe background with scroll parallax
  (`components/shared/BgStripe.tsx`).
- Logo size increased ~50% (proportionally) across both brand navs.
- Round pill buttons made consistent across Designerama.
- New Big Shoulders Display display font added for Designerama headings only
  (`--font-display-alt`, scoped via CSS variable override), leaving
  Portfolio's Plus Jakarta Sans untouched.
- Sentence-case applied to the Portfolio hero heading (was uppercase).
- Added a zoom effect to the ambient particle-dot background, tied to scroll
  percentage.
- Positioning copy updated to lead with "AI design consultancy."

## Earlier session — redesign: portal demoted, richer motion, real work

- `/` changed from a mandatory "two doors" portal splash to the Designerama
  home page directly; `/portfolio` became the first-class secondary page.
  Full reasoning in DECISIONS.md.
- Added shared motion primitives: `usePointerGlow`, `useMagnetic`,
  `CursorProvider` / `CustomCursor` for a custom cursor (disabled under
  reduced-motion or coarse-pointer devices).
- Restructured work/case-study content into a single registry
  (`lib/content/work.ts`, `WorkItem[]`) powering both the work grid and a
  dynamic `/portfolio/[slug]` case-study route, replacing separate static
  page files per case study.
- Added real case studies: GOtv (sourced from Figma), FNB, DStv TV Guide,
  DStv Rewards — upgraded from one-line cards to full situation/approach/
  outcome narratives.
- Re-exported the Designerama logo from its real high-fidelity 2010-era
  Photoshop source (preserved in `website_old/designerama logo/`), replacing
  a low-fidelity extracted PNG and a CSS `invert()` hack with proper
  light/dark logo assets.

## 2026-11-19

- **Deploy automated.** `scripts/deploy.sh` rsyncs the static export to xneelo over SSH (port 2222). Dry run by default, `--go` uploads and verifies live CSS. `visual/` is protected from `--delete`.
- **Agent files.** `public/llms.txt` extended (services, case studies); added `llms-full.txt` and `agents.md`; `robots.txt` names the main AI crawlers. Brought live in the same deploy as the Hanken Grotesk change.
