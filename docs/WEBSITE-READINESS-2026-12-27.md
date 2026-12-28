# Awy website readiness audit — December 27, 2026

> Publication follow-up: the owner confirmed Florida, United States, and waitlist retention until spring 2027, then authorized publication. Website-only policies are now in `public/website-privacy/` and `public/website-terms/`, linked from the footer and form and included in the sitemap. This supersedes the earlier draft-location and missing-facts notes below. App policy versions remain unchanged. No exact deletion day, automatic cleanup, general inquiry retention period, governing-law clause, analytics setup or legal-compliance certification is implied.

This is the audit record preceding the owner-approved website release. The final release keeps the existing public Privacy/Terms links, preserves the unfinished website-only policy drafts under `docs/drafts/`, and does not activate analytics. See `RELEASE-APPROVED-WEBSITE.md` for the approved release contents and verification scope. Existing iOS/backend work is outside this website release.

## Requested checklist

| Requested item                      | Result                                                    | Evidence / remaining work                                                                                                                                                                                                                                                                                                                                        |
| ----------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Privacy Policy                      | **Draft prepared; approval/details needed**               | Draft `docs/drafts/website-privacy/` covers actual form fields, optional updates, GitHub Pages/Formspree, tracking state and contact choices. Operator confirmed as Kyle D. Bousquet / LJB Media Entertainment; retention and jurisdiction remain open. App Privacy provisions/date are unchanged; company attribution is corrected.                             |
| Terms & Conditions                  | **Draft prepared; review needed**                         | Draft `docs/drafts/website-terms/` covers development previews, availability, forms and responsible use; jurisdiction/final terms need owner/legal review. App Terms provisions/date are unchanged; company attribution is corrected.                                                                                                                            |
| Remove frontend API keys/secrets    | **Scans pass; none recognized**                           | Expanded credential-pattern checks cover source and the built bundle. No real keys were found to remove or rotate. The existing public Formspree form ID is preserved. This is not a Git-history or exhaustive secret audit.                                                                                                                                     |
| Enforce HTTPS                       | **Verified live**                                         | HTTP returns 301 to HTTPS; HTTPS returns 200 with HSTS `max-age=31556952`. No host settings needed changing.                                                                                                                                                                                                                                                     |
| Cookie consent popup, if applicable | **Not applicable to current tracker-free implementation** | Browsing sets no cookies/local/session storage and makes no third-party requests in the tested site. No analytics/advertising script is active. Reassess and implement real controls before any optional tracking that needs consent.                                                                                                                            |
| Meta title and description          | **Pass**                                                  | Awy title, description, canonical URL, development status, OG/X descriptions and structured data verified.                                                                                                                                                                                                                                                       |
| Social share / OG image             | **Pass in draft**                                         | Both OG and X point to the existing clean-Duo/Air 1200×630 card. Automated checks now verify the active referenced file exists and matches both tags. No X cache refresh or publication performed.                                                                                                                                                               |
| Favicon                             | **Pass**                                                  | Existing Awy SVG favicon and Apple touch icon load. Header uses a new 998-byte, 64px version of the same authentic icon.                                                                                                                                                                                                                                         |
| Sitemap and robots.txt              | **Pass**                                                  | Existing sitemap covers the homepage and app legal pages; robots declares it. Unfinished website-only policy drafts are excluded from the public build and sitemap.                                                                                                                                                                                              |
| Image alt attributes                | **Pass**                                                  | Informative app images have descriptions; decorative branding image has empty alt with an accessible parent link. Runtime accessibility audit found no missing-alt violation.                                                                                                                                                                                    |
| Image compression and sizes         | **Improved**                                              | Added 560px Air WebP variants and a 210px hero variant from existing framed masters; accurate display sizes avoid oversized mobile downloads. Full-size links remain. App UI and framing content were not redesigned.                                                                                                                                            |
| Page load speed testing             | **Pass, local lab**                                       | Mobile Lighthouse performance improved 95→100; FCP 1.5→0.8s, LCP 2.9→1.5s, CLS 0.004→0, TBT 0ms. Final desktop also scores 100. These simulated localhost results are not live-user Core Web Vitals or a speed guarantee.                                                                                                                                        |
| Page color contrast                 | **Automated checks pass**                                 | Lighthouse accessibility 100; axe found no AA contrast/accessibility violations on desktop/mobile across homepage, legal pages, 404 and all three inquiry modes. Existing Awy colors were retained; no unnecessary palette change. Screenshot contents and manual assistive-technology acceptance are outside an automated web contrast audit.                   |
| Mobile responsiveness               | **Pass**                                                  | Existing Safari layout checks cover 320, 390, 820 and 1440px. New Chrome checks cover 390/1440px, with no horizontal overflow or broken images on tested pages.                                                                                                                                                                                                  |
| Custom 404                          | **Verified**                                              | Existing branded 404 loads; a real nonexistent live URL returns HTTP 404 and the Awy recovery page. Vite's SPA fallback is not evidence of production 404 behavior.                                                                                                                                                                                              |
| Broken links                        | **No failures found in tested navigation**                | Built static links plus rendered local links, section anchors, screenshot links and legal links checked. The two vendor-policy links return 200. No live form POST was used as a link test.                                                                                                                                                                      |
| Form data validation                | **Improved and tested**                                   | Trimmed required fields, native email/consent checks, explicit length checks, field allowlisting, no-cookie requests, sending/timeout/error behavior and rate-limit recovery. Automated tests use intercepted requests. A subsequent single owner-authorized live-site QA submission was accepted and its notification marked delivered by Formspree.            |
| Spam and malicious submissions      | **Approved settings live; QA delivered**                  | Formshield is enabled; required email and Name (1–100), optional Organization ≤120 and Message ≤600, and the `ljbbrands.github.io` domain restriction are saved and verified after reload. One authorized live-site QA record has update consent `no` and provider notification status `delivered`. CAPTCHA remains disabled. Client JavaScript can be bypassed. |
| Website analytics setup             | **Pending provider/account**                              | No configured account or public measurement/site identifier was found. Owner was asked which account to use. No fake or inactive integration is represented as working, and no new tracking was silently enabled.                                                                                                                                                |
| Clear, consistent CTAs              | **Improved**                                              | Homepage/nav and default form use “Register Interest”; other form modes use “Request Updates” and “Send Introduction”. Development/beta limitations remain clear. Conversion rate itself is not measured until analytics is configured.                                                                                                                          |

## Validation and limits

- Required CI checks pass: doctor, lint, formatting, **51 unit tests**, source/bundle secret checks, SEO and audit threshold. Production build and built-site link/accessibility/secret checks pass.
- **21 Safari browser tests passed**, including website policy navigation, tracker-free visits, trimmed plain-text submission, 429 recovery and all existing menu/layout checks.
- Final Lighthouse: mobile **100 performance / 100 accessibility / 100 best practices / 100 SEO**; desktop **100 / 100 / 100 / 100**. Mobile FCP 0.8s, LCP 1.5s, TBT 0ms, CLS 0. Scores are one final lab run per preset, not field measurements or a security/legal certification.
- The initial audit found four moderate development-tool advisories. The continuation resolved all four: Vitest is pinned to **4.1.12**, `semver` is **6.3.2**, and `postcss-selector-parser` is **6.1.6**. The complete dependency tree now reports **zero vulnerabilities**. React, React DOM, Vite, Tailwind and Framer Motion versions are unchanged. Production JS/CSS hashes are identical before/after this dependency update, and a clean isolated lockfile installation succeeds.
- The owner explicitly approved the Formspree writes and one delivery test after the earlier automatic-review block. All approved validation/domain settings persisted after reload. Live-site QA submission 184896514 contains update consent `no`, and its notification is marked `delivered` by Formspree. Actual mailbox placement was not independently inspected. See `FORM-SERVICE-VERIFICATION.md`.
- The website-only policy drafts are preserved under `docs/drafts/` and excluded from the public build until the retention/jurisdiction facts are confirmed. The existing canonical Privacy/Terms links and app policy versions remain in the release.
- Analytics and any applicable cookie/CAPTCHA consent implementation need the actual provider/account, data settings and final policy review. See `WEBSITE-ANALYTICS-AND-FORMS-2026-12-27.md`.

## Exact file scope of this audit

The pre-existing uncommitted redesign/screenshot work is not listed as new audit work. This audit changed:

- `index.html`: first-party font and hero preloads; referrer policy.
- `eslint.config.js`: narrowly recognizes the native lowercase `fetchpriority` attribute used with React 18.
- `package.json`: run source/built secret checks as part of post-build site verification.
- `package.json` and `package-lock.json` continuation: pin the patched Vitest release and resolve the vulnerable development-tool transitives. No production framework dependency version changed.
- `scripts/check-secrets.mjs`: modern credential formats and built-asset scan; never prints matching values.
- `scripts/check-seo.mjs`: verify the actual current OG/X image reference and file.
- `src/index.css`: licensed, locally hosted Sora faces.
- `src/components/FramedCapture.jsx`, `ProductMedia.jsx`, `DeviceFrame.jsx`: browser-compatible image priority hint.
- `src/components/SiteNav.jsx`: use the smaller matching header icon.
- `src/components/sections/ProductStory.jsx`: accurate phone image display sizes.
- `src/components/sections/Interest.jsx`: validation, payload allowlist, honeypot check, credential omission, rate-limit feedback, website privacy link and specific CTA labels.
- `src/components/sections/SiteFooter.jsx`: full website policy link names and destinations.
- `src/data/interest.js`: per-mode CTA labels.
- `src/data/projects.js`: responsive 210/420/560/840px candidate selection, as applicable.
- `tests/unit/interest.test.jsx`, `tests/unit/governance.test.js`, `tests/unit/awyProductMedia.test.js`: behavior/credential/image checks.
- `docs/PRIVACY.md`, `docs/SECURITY.md`: current factual data flow, limits and release-check behavior.

New files:

- `public/fonts/sora-latin.woff2`, `sora-latin-ext.woff2`, `Sora-OFL.txt`.
- `public/projects/awy/awy-app-icon-nav-64.webp`.
- `public/projects/awy/iphone-air-official-2026-12-26/{backdrop,challenges,colors,events,home,lounges,ripple,ripple-composer,spaces,strings,studio}-560.webp` and `home-210.webp`.
- The policy work is preserved in `docs/drafts/legal.css`, `docs/drafts/website-privacy/index.html` and `docs/drafts/website-terms/index.html`, excluded from the public release.
- `tests/e2e/website-readiness.spec.js`.
- This audit, `docs/WEBSITE-POLICY-REVIEW-2026-12-27.md`, and `docs/WEBSITE-ANALYTICS-AND-FORMS-2026-12-27.md`.

## Local evidence and previews

Workspace artifact directory: `outputs/website-readiness-20261227/` (outside the website checkout).

- `lighthouse-baseline-mobile.report.{html,json}`, `lighthouse-final-mobile.report.{html,json}`, `lighthouse-final-desktop.report.{html,json}`.
- `baseline-browser-audit.json`, `final-browser-audit.json`: rendered links, alt text, images, storage, requests, overflow and axe results.
- `final-{desktop,mobile}-{home,interest,404.html,website-privacy,website-terms}.png`: preview screenshots.
- `http-headers.txt`, `https-headers.txt`, `live-404.html`: live transport/error evidence; no production settings changed.
- `ci.log`, `build.log`, `site.log`, `safari.log`, `production-audit.json`: checks.
- `browser-audit.mjs`: repeatable local audit script. Lighthouse 13.9.1 was installed only in a temporary tool directory, not added to website dependencies.

## References for account work

GitHub documents HTTPS enforcement and removal of mixed HTTP assets in its [Pages HTTPS guidance](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https). Live redirects and HSTS were verified independently.

Formspree documents server handling of the `_gotcha` field in [honeypot filtering](https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering). Its [domain restriction](https://help.formspree.io/articles/form-and-project-settings/restrict-to-domain), [form rules](https://help.formspree.io/articles/advanced-features/form-rules/) and [Turnstile integration](https://help.formspree.io/articles/form-and-project-settings/protecting-your-forms-with-cloudflare-turnstile) describe account features to verify; their existence is not evidence that this account has them enabled.

## Continuation evidence

`outputs/website-readiness-continuation-20261227/` preserves the four-advisory baseline, candidate package metadata, installation logs, zero-finding final audit, clean lockfile installation, CI/build/site checks, and before/after production bundle hashes. Vitest 4.1.12 addresses both reported mocker issues without moving to Vitest 5; see the reviewed [path traversal advisory](https://github.com/advisories/GHSA-82fw-gwwq-j7x9) and [manual mock registration advisory](https://github.com/advisories/GHSA-qxg6-89mg-rqv8).

One browser run overlapped a rebuild of the served files and failed two content checks (19 passed). Its log remains as `safari-overlapping-build.log`. A subsequent run against a stable build passed **21/21**; no failing assertion was removed or relaxed. The final CI run passed **51/51** unit tests.
