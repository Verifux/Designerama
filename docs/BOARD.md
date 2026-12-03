# Designerama — Board (SOURCE OF TRUTH)

**This file is the board of record.** It lives in git: free, permanent, versioned, never locked.
Unlike Verifux's board, there's no backend here to make this DB-authoritative, Designerama is a
static export with no admin API, so this file itself is edited directly, not synced from a live
dashboard. Mirror in Slack (#designerama) is a lightweight notification surface only, same rule as
Verifux: don't depend on Slack for the record, this file is the record.

Convention: tickets are `DR-NN`, sequential; highest used is **DR-11**.

_Last updated: 2026-12-03 (board created)_

## 📋 To do / backlog

| Ticket | What | Notes |
|---|---|---|
| DR-1 · Hero headline decision | `lib/content/designerama.ts` | "Most software isn't badly designed. It's badly diagnosed." is the exact not-X-but-Y shape the humanizer rule flags, and it repeats once more lower on the same page (`WhyItMatters`). A direct, single-sentence alternative is drafted: "Most software fails from a wrong diagnosis, not bad design." Not touched without Kish's explicit sign-off, it's a live, tested headline. |
| DR-2 · Founders vs. enterprise positioning anchor | repositioning strategy | Open since the original Jul 2026 repositioning plan, flagged there as explicitly provisional: anchor on "founders and startups" or on "high-stakes product decisions" given the real evidence base (SuperSport, FNB, continental broadcast). Never confirmed against real inbound. Needs Kish's real signal, not something to decide from here. |
| DR-3 · Rotate the xneelo FTP password | `.deploy.env` | Needs Kish's hands on the xneelo panel. |
| DR-4 · CCBot still gets 429 | host-level, xneelo | Checked 3 Dec: GPTBot, ClaudeBot, PerplexityBot and OAI-SearchBot all get a clean 200 now. CCBot (Common Crawl) still 429s. Partial fix, not closed. |
| DR-5 · No security headers set on the live site | host-level, xneelo | Checked 3 Dec via real response headers, not the repo: no X-Frame-Options, CSP, HSTS, or Referrer-Policy present at all. `.htaccess` lives only on the host (excluded from rsync on purpose), so this needs a host-side change, can't be fixed from the repo alone. |
| DR-6 · One real contact-form send, end to end | `/` enquiry form → FormSubmit → hello@designerama.co.za | Ready to execute, needs a quick go-ahead since it sends a real email and submits a real form. |
| DR-7 · Engagement duration + VAT treatment for the services FAQ | `lib/content/services.ts` | Needs real facts only Kish has; currently the FAQ says these aren't published and points to the enquiry form, which is honest but not a final state. |
| DR-8 · GA4 consent notice decision | `/privacy`, site-wide | A policy call, not a build task. `/privacy` currently states plainly there's no consent banner at present; that's accurate, the open question is whether to add one. |
| DR-9 · Real SuperSport case-study depth content | `lib/content/work.ts` | Constraints, alternatives considered, research method, lessons learned. Kish chose "walk me through one now" a while back; the walkthrough hasn't happened yet. Schema already supports it, nothing invented in the meantime. |
| DR-10 · Decide whether Decisions/Timeline/Lessons in Designerama HQ (Notion) become real linked databases | Notion | Currently plain markdown tables, like Verifux HQ's used to be before it got real databases. Not urgent, a structural nice-to-have. |

## ✅ Done — shipped & deployed

| Ticket | Commit(s) | Notes |
|---|---|---|
| Phase 5 · MCP/CLI proof, AI Product Strategy productised, Verifux craft strip | `a48f151` | 2026-11-20. Full writeup in `docs/DECISIONS.md`. |
| Phase 6 · Design Intelligence given a real page | `0a0d7ba` | 2026-12-01. |
| Phase 7 · Font system unified across both brands, typography retuned | `5fa8c6e`, `1807c89` | 2026-12-03. Reversed a documented 19 Nov decision, on Kish's explicit instruction. Full investigation and reasoning in `docs/DECISIONS.md`. |
| `/privacy` heading missed in the Phase 7 sweep | `e275fce` | Caught while working DR-7/DR-8, inline in the page file so the component-only grep walked past it. |
| `/design-intelligence` updated for the real repo's v1.7.0 | `123997c` | Page said "four skills," repo had shipped `audit-snapshot` and `jury` the day after the page went live. Re-verified against the real repo before rewriting. |
| DR-11 · Mark's first standing-rule sweep, two overclaims fixed | `fd5e7ca` | `/why-verifux` and the AI Product Strategy tier described the paid, closed `cli-pro` CI gate as open-source and registry-listed; only `@verifux/mcp` is. `/design-intelligence`'s FAQ schema still said "four skills" after the visible copy was already fixed. Both corrected and verified live. Full findings in `docs/DECISIONS.md`. |

## 🗑️ Dropped / closed

_(none yet)_
