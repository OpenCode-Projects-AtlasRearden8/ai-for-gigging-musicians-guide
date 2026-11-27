# STATUS

## What was built

A beginner-friendly manual and static site for local cover-band and wedding musicians who handle booking, promo, contracts, rehearsals, and setlists alone.

Contents:

- `docs/01-booking-outreach.md` — venue research, inquiry structure, AI drafting prompts, follow-up cadence, reply scripts, pipeline tracking, privacy boundaries, and a 45-minute weekly admin block.
- `docs/02-press-kit-and-promo.md` — six-piece press kit, 50/150/300-word bios, AI bio prompts, photo and clip guidance, setlist one-pager, wedding music worksheet, tech rider, captions, PDF assembly, and file naming.
- `docs/03-contracts-and-negotiation.md` — plain-English contract questions, red flags, negotiation principles, scripts for deposits, overtime, cancellations, and budget objections, payment tracking, and when to walk away.
- `docs/04-rehearsal-and-set-pacing.md` — 90-minute rehearsal template, song status tracker, energy mapping, four setlist shapes, wedding timeline integration, requests, encores, and post-gig review.
- `docs/templates.md` — copy-paste emails, prompts, worksheets, checklists, scripts, a band AI use policy, and a glossary.
- `site/` — generated static HTML site with responsive styling, navigation, print styles, and a license page.
- `site-src/` — landing page Markdown and the site stylesheet.
- `scripts/build-site.js` — offline Markdown-to-HTML build using only Node's standard library.
- `test/guide.test.js` — offline test suite for word counts, topic coverage, links, navigation, the license line, secrets, and unfinished markers.
- `README.md` — expanded project overview with why it exists, what makes it different, the guide map, usage commands, verification, and license credit.
- `site-src/index.md` — landing page with differentiators, the weekly admin loop, AI guardrails, voice guidance, and local run instructions.
- `LICENSE`, `idea.md`, `package.json` — MIT license, quality-gate statement, and scripts.

All examples are fictional. No secrets, API keys, personal data, or workflow files are included. The project is licensed under the MIT License with the exact line `Copyright (c) 2026 Asdale Dynamics, LLC`.

## How to run it

From the project folder:

```bash
npm run build
npm test
npm run serve
```

Then open `http://localhost:8000`.

You can also open `site/index.html` directly. No install step is needed because there are no external dependencies. Node 18 or newer is required for the build and tests. Python 3 is only needed for the optional local server.

## Verification results

Verified on 2026-11-27 with Node v20.19.2 and Python 3.13.5.

- `npm test` builds the site and passes all 13 tests:
  - Four core guides each contain at least 3,000 words.
  - Templates guide is at least 1,800 words with 20+ code fences.
  - Core guides cover the promised topics: venue outreach, press kits, contracts, negotiation, rehearsal plans, set pacing, voice, and the no-AI-music guardrail.
  - README and the site home link to every guide.
  - No obvious secret or private-key patterns are present.
  - README contains a `## Usage` section with `npm run build`, `npm test`, and the explicit local server command.
  - LICENSE contains the exact copyright line and MIT warranty text.
  - All local Markdown links resolve.
  - All generated site links and anchors resolve.
  - Every generated page includes navigation, a main landmark, and the Asdale Dynamics, LLC credit.
  - STATUS.md records what was built, how to run it, verification, and gaps.
  - No unfinished markers or workflow files are present.
  - All expected generated pages exist.
- Word counts at verification: booking 5,402; press kit 4,083; contracts 4,726; rehearsal 4,253; templates 3,344.
- Generated site: 7 HTML pages plus `style.css`.
- Build output: `Built 7 pages in site/`.
- Local HTTP check: all 7 HTML pages and `style.css` returned HTTP 200.

## Known gaps

- The contract chapter is education, not legal advice. It does not replace a local lawyer, insurance agent, or tax professional.
- The manual is intentionally focused on local cover bands and wedding bands. It does not cover original-artist touring, label deals, or advanced production.
- The site is a static manual. It has no search, accounts, comments, or analytics.
- The examples use fictional band, venue, and planner names. They are realistic in shape, not real endorsements or case studies.
- The build and tests are offline and dependency-free. There is no CI workflow because the project instructions prohibit adding workflow files.
- Browser testing was limited to generated HTML structure and link checks; the CSS is responsive and print-friendly but was not tested across every browser and device.
- No music, audio, or AI-generated media is included, by design.
