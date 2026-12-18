# Awy website direction — December 6, 2026

Prepared December 6; the founder authorized publication of this design and copy on December 7. The release includes the fresh Home capture and the previously approved Spaces, Strings inbox, and Canvas previews. Those three fresh captures remain pending reliable physical Air navigation. Deployment success must be verified from the GitHub Pages run.

## Founder direction

Preserve the existing Awy navy, violet, and blue design while making app capabilities easier to explore. Use a shared Liquid Glass material with readable text and less clutter. See the [copy and terminology guide](AWY-WEBSITE-COPY-TERMINOLOGY.md) for the current brand language.

Product copy centers on Connections, chronological content, and separate consent choices for messaging and personal spaces. No follower model or follower-count marketing was added. Development intent is described as work in progress. No unfinished Issue 06 workflow, guest posting, or universal theme unlocking is advertised as shipped.

Awy is in development; an external beta is not available yet. Navigation and hero actions invite visitors to register interest. The form does not promise access or reserve a beta place. Its endpoint, data fields, intent values, email opt-in contract, success/error handling, and privacy links remain unchanged. Legal pages are unchanged.

## Presentation

The primary ProductStory presentation is now a four-screen carousel: Home, Spaces, Strings, Canvas. It retains the existing chapter content, canonical order, screen framing, and real app captures. Buttons support keyboard activation and announce selection; Previous/Next controls have bounded ends and a live status. A scoped horizontal swipe on the image also changes slides; ordinary vertical page scrolling remains available. No automatic rotation or global keyboard/wheel interception was added. Hidden slides are removed from focus and accessibility traversal. The hero's existing screen selector remains independent.

Glass uses one shared set of fill, edge, highlight, shadow, and backdrop tokens for navigation, the carousel, FAQs, recruitment, and footer. It has an opaque fallback without backdrop support and opaque overrides for increased contrast/reduced transparency preferences. Text remains on dark surfaces; no text distortion or moving optical effects were added. Mobile shows the screenshot before the feature description. Controls are at least 44 px high.

The brand line appears in the hero, footer, FAQ, page/social descriptions and share image. The social graphic now leads with the real Awy icon and name instead of the old parent-company-only message. Its SVG source and 1200 × 630 PNG export are retained; it contains no fabricated app UI.

## Capture provenance and remaining blocker

A new genuine physical iPhone Air Home capture was taken on December 6 using Apple's supported screenshot command. Device identity/model and current OS were checked read-only. Source: the website chat's `outputs/screenshot-refresh-20261206/originals/Air-current-screen.png`; its capture receipt and device details are retained privately in `work/air-capture-20261206`. It is 1260 × 2736. `outputs/screenshot-refresh-20261206/image-provenance.json` binds the original hash and current responsive derivatives.

Both Home derivatives are proportional Lanczos resizes encoded as lossless WebP; decoded pixels match the resized original. No app image was retouched, recolored, composed, or fabricated. Both the hero and carousel use the new Home asset.

Spaces, Strings inbox and Canvas still use their previously published October 23, October 22 and October 24 physical captures respectively. Newer retained simulator fixtures/failed-content notification screens are unsuitable replacements. Do not call the four-screen capture refresh complete.

Native Device Hub controls initially could not select a device. Restarting only the viewing application with **Quit and Keep Simulators Running** restored selection of the physical Air and its live Home view. The viewer still remained in a background/thumbnail state and native navigation controls failed; two native-control connections expired. Direct screenshot capture worked and produced Home only. No fresh Spaces, Strings inbox, or Canvas capture was claimed. Next step: the founder can position the Air on Spaces, then Strings and Canvas in turn, allowing direct capture without unreliable Mac navigation.

No iOS source, backend, app installation, signing, device settings, account, membership, messages, or posts were changed. No simulator was started/stopped by this website task. No website merge, deployment, domain/DNS or hosting change occurred during the December 6 preparation. The separate December 7 publication authorization covers the existing GitHub Pages release workflow.

## Checks

Required CI passes: doctor, lint, formatting, 46 unit tests, secret scan, SEO and the existing high-severity audit gate. Production build and static link/accessibility checks pass. The two compatible development-dependency patches prepared on December 5 remain: cross-spawn 7.0.6 → 7.1.2 and ws 8.21.3 → 8.23.1; no application framework or manifest change. Two moderate Vitest development advisories remain below the unchanged gate.

The updated Safari/WebKit suite passes 15/15 sequentially. Two earlier runs had 14 passing checks and one failing FAQ selector: WebKit exposes native summary controls as generic elements and includes the visual plus in raw text. The test now targets the actual summary within Questions; the focused check and full confirmation pass. Earlier logs are retained and counts overlap, not summed. No application behavior was weakened to satisfy a test.

Manual browser review at 1280 × 900 and 390 × 844 confirms the updated brand/copy, real Home capture, desktop glass, mobile image-first layout, screen switching, a single visible carousel slide, no horizontal overflow, 44 px carousel controls, and no browser warning/error logs. Opaque CSS fallbacks are implemented; no full assistive-technology audit is claimed. Previews, exact changed-file hashes, source patch, archive and logs are in `outputs/glass-preview-20261206` in the website chat.

## December 7 pre-deployment safe-area correction

A late Bugbot review on PR12 identified a real hero-badge overlap on notched phones. The release was merged but not deployed when the finding arrived. A focused Safari bounds check reproduced it: with a 59 px top safe area, the fixed navigation ended at 141 px while the badge began at 112 px.

Hero top padding now includes the same top safe area as the fixed navigation at both responsive breakpoints. A bounds-based regression check verifies at least 16 px clearance with both zero and 59 px safe-area values; the corrected phone layout retains a 30 px gap. The safe-area value is supplied through the existing CSS variable for browser testing, not claimed as a new physical-device capture. The initial failure is retained in the December 7 release packet. Final release verification includes 46 unit tests and 16 Safari checks. This is a spacing-only correction; capture scope and product copy are unchanged.
