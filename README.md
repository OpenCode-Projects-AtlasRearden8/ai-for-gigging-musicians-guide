# AI for Gigging Musicians

A plain-English manual and template pack for local cover-band and wedding musicians who handle booking emails, setlists, and promo alone. It covers AI-assisted venue outreach, press kits, contract questions, rehearsal plans, and set pacing while keeping your voice and keeping AI away from the music itself.

Built and maintained by **Asdale Dynamics, LLC**.

## Why this exists

Local bands rarely lose gigs because the music is bad. They lose them because one person is doing the booking, the promo, the contract reading, and the rehearsal planning between shifts. This manual turns that admin into a small weekly loop and gives you AI prompts that protect your voice instead of flattening it.

## What makes it different

- **Voice-first, not template-first.** Every prompt starts with your facts and a short voice bank, so the draft still sounds like your band.
- **Local-first and offline.** No accounts, no tracking, no API keys, no subscriptions, and no network calls.
- **No AI-generated music.** AI drafts admin only. The live show stays live.
- **Built for the whole admin loop.** Outreach, press kit, contracts, rehearsals, and set pacing live in one place.
- **Templates you can actually use.** Emails, scripts, worksheets, checklists, and a band AI use policy.
- **Plain-English contract help.** Education and better questions, not legal advice.

## Who this is for

You are the singer, guitarist, drummer, or bandleader who also runs the inbox. You book the rooms, send the follow-ups, make the one-page kit, read the venue agreement, and remind everyone what to rehearse. You do not have a manager, a publicist, or a booking agent. You have a day job and a band chat.

This manual is for you if:

- You play in a local cover band or wedding band.
- You handle booking, promo, contracts, or rehearsals yourself.
- You want AI to save time on admin without making your band sound generic.
- You want a repeatable system that fits in a 45-minute weekly block.
- You want a hard line against AI-generated music and fake proof.

It is not for you if you are looking for a booking marketplace, a press-release mill, or a tool that writes songs for you. This is a manual for the work around the music.

## What is inside

| Guide | What it helps you do |
| --- | --- |
| [Booking outreach without the copy-paste trap](docs/01-booking-outreach.md) | Research venues, write an inquiry that sounds like you, follow up on a cadence, and track the pipeline. |
| [A press kit that sounds like you](docs/02-press-kit-and-promo.md) | Build a one-page kit, three bio lengths, photo and clip guidance, a setlist sheet, a tech rider, and social captions. |
| [Contract questions and plain-English negotiation](docs/03-contracts-and-negotiation.md) | Know what a local gig agreement should cover, ask better questions, and use scripts for deposits, overtime, cancellations, and budget objections. |
| [Rehearsal plans and set pacing](docs/04-rehearsal-and-set-pacing.md) | Run a 90-minute rehearsal, track song status, map energy, and build setlists for weddings, bars, corporate events, and festivals. |
| [Templates and checklists](docs/templates.md) | Copy-paste the emails, prompts, worksheets, checklists, and scripts from every chapter. |

The static site in `site/` contains the same guides as clean HTML pages with navigation and print styles. The Markdown in `docs/` is the source of truth.

## Usage

Copy-paste these commands from the project folder. Node 18 or newer is required. Python 3 is only needed for the optional local server. There are no external dependencies and no install step.

```bash
# Build the static site from the Markdown guides
npm run build

# Run the offline test suite (rebuilds the site, then checks word counts and links)
npm test

# Serve the site locally, then open http://localhost:8000
npm run serve

# The same server command, written out explicitly
python3 -m http.server 8000 --directory site
```

You can also open `site/index.html` directly in a browser. The site has no accounts, no tracking, no API keys, and no network calls.

To read the manual without the site, open the guides in `docs/` in any Markdown viewer or on GitHub.

## How to use the manual

The guides are written to be read in order, but you can jump to the fire in front of you.

1. Start with the weekly admin loop in [booking outreach](docs/01-booking-outreach.md). It is the spine of the system.
2. Build the six-piece [press kit](docs/02-press-kit-and-promo.md) so you have something to send.
3. Use the [contract checklist](docs/03-contracts-and-negotiation.md) before you sign anything with a deposit.
4. Use the [rehearsal template](docs/04-rehearsal-and-set-pacing.md) before the next show.
5. Keep the [templates](docs/templates.md) open while you work.

The whole system is designed around a 45-minute weekly block: 10 minutes of research, 15 minutes of drafting and sending, 10 minutes of follow-up, and 10 minutes of improving one thing. It is small on purpose. A system you actually use beats a system that looks impressive.

## AI ground rules

This project has a clear point of view:

- **AI drafts admin, not music.** Use it for emails, bios, captions, contract explanations, rehearsal plans, and setlist options. Do not use it to generate music, vocals, or backing tracks for a live cover band.
- **Facts come from you.** AI should never invent venues, credits, awards, quotes, or numbers. Check every draft.
- **Your voice wins.** If a draft sounds like every other band, edit it or throw it out.
- **Private information stays private.** Redact names, addresses, fees, and contract terms before pasting anything into a tool.
- **You send, sign, and decide.** AI does not get the final word on money, dates, or creative choices.
- **Contracts are education, not legal advice.** The contract guide helps you ask better questions. It does not replace a lawyer.

## Project structure

```text
.
├── docs/                  # Markdown source for the five guides
├── site/                  # Generated static HTML site
├── site-src/              # Site landing page source and CSS
├── scripts/build-site.js  # Offline Markdown-to-HTML build
├── test/guide.test.js     # Offline tests for word counts and links
├── idea.md                # Quality-gate problem statement
├── LICENSE                # MIT License
├── package.json           # Build, test, and serve commands
├── README.md              # This file
└── STATUS.md              # Build and verification record
```

The build script uses only Node's standard library. It converts headings, paragraphs, lists, links, blockquotes, code fences, and checkboxes. It rewrites `.md` links to `.html` in the generated site. The test suite checks that the core guides meet the word-count floor, that local links resolve, that generated pages include navigation, and that no unfinished markers or workflow files are present.

## Verification

The project is verified offline with:

```bash
npm test
```

The suite currently runs 13 offline checks:

- Four core guides at 3,000+ words each.
- A substantive templates guide with copy-paste blocks.
- Core guides cover the promised topics: venue outreach, press kits, contracts, negotiation, rehearsal plans, set pacing, voice, and the no-AI-music guardrail.
- README and the site home link to every guide.
- No obvious secret or private-key patterns are present.
- A README Usage section with the exact commands above.
- The exact MIT copyright line for Asdale Dynamics, LLC.
- Every local Markdown link resolves to a real file.
- Every local site link resolves and every anchor exists.
- Every generated page includes navigation and the LLC credit.
- STATUS.md records what was built, how to run it, verification, and gaps.
- No unfinished markers or workflow files.
- All expected generated pages exist.

See `STATUS.md` for the latest verification results and known gaps.

## License

MIT License. See [LICENSE](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.

A project by **Asdale Dynamics, LLC**. The guide is written for beginner musicians and small bands. Use it, adapt it, and make it fit your band.
