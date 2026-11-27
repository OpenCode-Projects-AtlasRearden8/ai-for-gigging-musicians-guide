# AI for Gigging Musicians

You play in a local cover band or a wedding band. You are also the booking manager, the press-kit maker, the contract reader, and the person who remembers the setlist. This guide is for that person.

It is a plain-English manual for using AI to handle the admin side of gigging without sounding like a robot, without handing over your creative decisions, and without letting a tool generate music for a live band that sells live playing.

> **The deal:** AI can help you draft the email, organize the press kit, explain a contract clause in plain English, and build a rehearsal plan. It cannot know your band, your audience, or your voice unless you give it facts. It should never invent credits, venues, guarantees, or songs. And it should never stand in for the music you actually play.

## What makes this different

- **Voice-first, not template-first.** Every prompt starts with your facts and a short voice bank, so the draft still sounds like your band.
- **Local-first and offline.** No accounts, no tracking, no API keys, no subscriptions, and no network calls.
- **No AI-generated music.** AI drafts admin only. The live show stays live.
- **Built for the whole admin loop.** Outreach, press kit, contracts, rehearsals, and set pacing live in one place.
- **Templates you can actually use.** Emails, scripts, worksheets, checklists, and a band AI use policy.
- **Plain-English contract help.** Education and better questions, not legal advice.

## Start here

Read the guide that matches the fire in front of you:

- [Booking outreach without the copy-paste trap](../docs/01-booking-outreach.md) — research venues, write an inquiry that sounds like you, follow up, and track the pipeline.
- [A press kit that sounds like you](../docs/02-press-kit-and-promo.md) — bios, photos, setlist one-pagers, tech riders, social captions, and a clean PDF.
- [Contract questions and plain-English negotiation](../docs/03-contracts-and-negotiation.md) — what a local gig agreement should cover, what to ask, and how to ask for more money without burning the room.
- [Rehearsal plans and set pacing](../docs/04-rehearsal-and-set-pacing.md) — a 90-minute rehearsal template, song status tracking, wedding timelines, and setlists that build energy.
- [Templates and checklists](../docs/templates.md) — the copy-paste blocks, worksheets, scripts, and checklists that go with every chapter.

## The weekly admin loop

Most solo-handling musicians do not need a giant productivity system. They need a repeatable loop that fits between shifts, day jobs, and load-in. This manual is built around a 45-minute weekly block:

1. **Monday or Tuesday: 15 minutes of venue research.** Pick five rooms, venues, or planners that fit your band. Write down the decision-maker, the contact route, the date window, and one specific reason you are a fit.
2. **Wednesday: 20 minutes of outreach and follow-up.** Send new inquiries, follow up on old ones, and update the pipeline. Use the templates, then edit until it sounds like you.
3. **Thursday or Friday: 10 minutes of promo and admin.** Update the press kit, post one piece of proof, check the calendar, and move contract questions forward.
4. **Before rehearsal: 10 minutes of planning.** Pick the three songs that actually need work, write the transitions you keep fumbling, and send the plan to the band.

That is the whole system. The rest of the guide is detail, scripts, and guardrails.

## What AI is good at here

AI is useful for the parts of gigging admin that are repetitive but still need judgment:

- Turning a pile of facts into a first draft of a venue email.
- Rewriting the same bio for a wedding planner, a bar, and a corporate buyer.
- Explaining a confusing contract sentence in plain English so you can ask a better question.
- Building a rehearsal plan from a list of songs and a list of problems.
- Mapping a wedding timeline to set blocks and energy changes.
- Generating options for subject lines, captions, and follow-ups that you then edit.

It is bad at the parts that require taste, trust, and local knowledge. It does not know that the venue coordinator hates PDFs, that the bride's father is paying, that the room has a noise curfew, or that your singer needs a lower key on the second set. You do.

## What AI should not do here

- **Do not generate music, vocals, or backing tracks for a live cover band** and pass them off as your performance. This manual is about admin. The product is you playing.
- **Do not let AI invent facts.** No fake venue names, fake press quotes, fake awards, fake streaming numbers, or fake client lists.
- **Do not paste private or sensitive information** into a tool you do not trust. Redact names, addresses, fees, and contract language when you can. Ask before uploading another person's photo or message.
- **Do not let AI sign, send, or promise anything.** It drafts. You decide. You send.
- **Do not let AI flatten your voice.** If the draft sounds like every other band's website, it is not done.

## Keep your voice

The fastest way to keep your voice is to build a one-page voice bank before you ask for a draft. Write down:

- Five words people use about your band.
- Three words you never want to use about your band.
- One sentence that sounds exactly like you.
- One sentence that sounds like a wedding website robot.
- The names of two local venues or bands that share your vibe.

Paste that bank into every prompt. Then read the draft out loud. If you would not say it to a venue coordinator in a parking lot, cut it. The [press kit guide](../docs/02-press-kit-and-promo.md) walks through the full exercise.

## A note on contracts

The contract chapter is education, not legal advice. It helps you spot the questions worth asking and gives you plain-English scripts for asking them. It does not replace a lawyer, and it does not tell you what your local law requires. When real money, liability, or exclusivity is on the line, get local advice.

## Run this site locally

This is a static site generated from Markdown in `docs/`. It has no accounts, no tracking, no API keys, and no external dependencies. From the project folder:

```bash
npm run build
npm test
npm run serve
```

Then open http://localhost:8000. You can also open `site/index.html` directly in a browser. The build and link checks run offline with Node. The source, templates, and tests live in the project folder. See the project README for the full project notes.

The guide is licensed under the MIT License and is a project by Asdale Dynamics, LLC. Use it, adapt it, and make it fit your band.
