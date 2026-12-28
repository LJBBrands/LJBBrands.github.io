# Security

## Public site threat model

This repository ships a static marketing site. There is no authenticated session and no trusted server of our own. Anything in `src/`, `public/`, or `index.html` is public.

## Must never appear in the repo or client bundle

- API keys, tokens, private keys, or `.env` files
- Form-provider secrets
- Apple Team IDs, signing certificates, or bundle-identifier internals unless a human proves they are required and public
- Supabase service-role keys or project secrets
- Investor decks, cap tables, valuations, or data-room files

## Contact

The only published inbox is `dev.ljbmedia@gmail.com` (`src/data/contact.js`). Company addresses stay unpublished until a human confirms they exist.

`mailto:` is not a secure intake system. Do not describe it as one.

## Automated checks

- `npm run check:secrets` scans workspace source and any built HTML/JS/CSS/JSON for recognized credential patterns and unexpected email addresses; findings print file/type, never matched credential values
- `npm run check:site` repeats the scan after the build, so release checks inspect the actual frontend bundle as well as source
- CI runs that scan on every pull request and on `main`
- CI runs `npm audit --audit-level=high`
- Enable Dependency graph, then GitHub Dependency Review, plus Secret Protection / push protection (human GitHub-settings steps). This repository is public; Dependency graph does not require GitHub Advanced Security here, but the official review action still fails until the graph is enabled.

The Formspree public submission ID is not an admin credential. Its endpoint and field contract must remain intact. Browser validation, field allowlisting and a honeypot do not replace provider-side validation, spam filtering, rate limits and origin restrictions. Account settings and end-to-end inbox delivery remain unverified in the December 27 audit; see `WEBSITE-ANALYTICS-AND-FORMS-2026-12-27.md`.

Pattern scanning is not a complete secret-discovery or security audit. This check does not scan Git history or prove provider-side credential validity. If a real secret is found, revoke/rotate it at its provider as well as removing it from the frontend; do not print it in logs or reports.

## Dependency changes

Do not add packages without a concrete need. High-severity dependency review findings must be resolved or explicitly waived by a human.
