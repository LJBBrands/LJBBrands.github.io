# LJB Media Entertainment Website

These instructions apply to the entire repository.

## Scope

Preserve and evolve the existing website. Do not rebuild it, replace the stack, or begin **Website 2.0** unless a human explicitly requests that work.

This is the public **Awy** consumer product website, attributed to **LJB Media Entertainment**.

## Brand

- The public parent brand is **LJB Media Entertainment**. Do not append “LLC” or another legal suffix, or claim registration, without owner confirmation.
- The only product presented on this site is **Awy**.
- Do not add **Arclia**, **Arbor**, or any unshipped product to public UI, metadata, or navigation until copy and assets are approved.
- Do not use the internal codenames **Atlas** or **Project Atlas** in public-facing UI, navigation, metadata, alt text, status labels, or customer-facing copy.
- Keep the existing dark visual system with restrained white and neon-green accents.
- Prefer focused, incremental changes over redesigns.

## Site shape

- Primary public presentation is the homepage: hero → **ProductStory** → Questions → waitlist/contact.
- ProductStory is the current primary product presentation. Do not restore a project-directory card/dialog as the main product path unless a human asks.
- The Formspree waitlist is live. Do not change the endpoint or field contract unless a human asks.
- Production publishing is a manual GitHub Actions deploy from `main`. Agents do not deploy.

## Engineering standard

Write professional, human-maintainable frontend code.

Do not ship:

- AI slop, dead components, duplicate CSS, or meaningless abstractions
- fake data, fake investor metrics, fake testimonials, or fake team members
- placeholder links or forms presented as operational
- client-exposed secrets
- inaccessible interactive elements
- unnecessary animation or dependency churn
- inflated marketing claims

## Human-only operations

Agents must not do these without explicit written approval:

- production secrets
- domain / DNS changes
- production form-backend credentials
- public investor financial claims
- legal-policy publication
- analytics provider changes
- production deployment approval
- Website 2.0 architecture migration
- publishing unconfirmed company mailboxes
- merging to `main` unless a human explicitly asked for that merge

## Agent-ready work

An issue is agent-ready only when it has:

1. A single, testable outcome
2. In-scope files or surfaces
3. Out-of-scope / human-only items named
4. Acceptance checks (lint, tests, build, and any UI/a11y notes)
5. No requirement to invent product facts, metrics, or legal text

If those are missing, stop and report the gap. Do not guess.

## Privacy and security

- The only published email is `dev.ljbmedia@gmail.com` until a human confirms company mailboxes.
- Collect only necessary contact fields. Do not commit investor materials, decks, or data-room files.
- Do not put API keys, signing secrets, Apple Team IDs, or environment credentials in frontend code.
- Do not present `mailto:` or an unfinished form as a secure submission backend.

## Stack

Keep React 18, Vite 8, Tailwind 3, and Framer Motion 11 unless a human approves a change. Node `24.19.0` and npm `11.17.0` are pinned.

## Required workflow

1. Inspect the relevant implementation before editing.
2. Keep the change scoped. Preserve unrelated work.
3. Check accessibility and responsive behavior for affected UI.
4. Run `npm run doctor`, `npm run ci`, and `npm run build` when practical.
5. If the production build cannot run, report the blocker and do not claim the work is complete.
6. Do not deploy or change GitHub Pages settings unless explicitly requested.
