# Awy screenshot refresh — December 5, 2026

Historical preparation record. The current design and Home asset are superseded by `AWY-WEBSITE-DIRECTION-2026-12-06.md`; the original December 5 packet remains preserved in the website chat outputs.

Status: prepared locally; full refresh awaits current clean Spaces, Strings inbox, and Canvas captures. Production is unchanged.

## Home/Profile

Both the hero and section 01 now reference the genuine physical iPhone Air capture from December 5, 2026, retained as `iphone-preview-delivery-20261205/Air/Air-initial.png` in the iOS repository's local evidence. Its `RESULT.json` records the screenshot and its SHA-256. This website task did not operate the device, app, Xcode, backend, or accounts.

Original: 1260 × 2736, SHA-256 `9e6a483dff4cddcfa46fafb862dca42187d45328a8c4d29d2df1e46413961dec`.

New assets: `public/projects/awy/iphone-air-2026-12/home-420.webp` (420 × 912, 126716 bytes) and `home-840.webp` (840 × 1824, 364640 bytes). The only transformation is proportional Lanczos resize and lossless WebP encoding. Decoded pixels exactly match the resized source. Responsive selection, framing, preview labels, screen choices, site branding, layout, forms, and feature claims are preserved. Alternative text now describes the visible Express Yourself composer.

## Remaining captures

- Spaces: published October 23 physical capture remains; no current clean physical Spaces capture found. October 27 physical delivery images show Home, not Spaces.
- Strings: published October 22 physical inbox capture remains. Newer retained Strings notification-destination test screens show unavailable content and do not replace the inbox.
- Canvas: published October 24 physical capture remains. November 10 captures are signed-out simulator fixtures and do not establish a current physical Air capture.

These three retained website images are historical previews, not a claim of current screenshot acceptance. Do not describe all four screens as refreshed until suitable current captures replace them. Studio remains excluded. No unfinished consent, guest-post, or universal-theme-unlocking claim was added.

## Supporting checks

Two existing screenshot tests were tied to October asset paths; they now accept the October and December capture directories. The existing browser test's Home image description was aligned with the new alternative text. No new test suite was added.

The required dependency audit found critical `cross-spawn` and high `ws` development-tool advisories. Only their compatible transitive locked versions changed: cross-spawn 7.0.6 → 7.1.2 and ws 8.21.3 → 8.23.1. The package manifest and application framework versions are unchanged. Remaining moderate Vitest development advisories are below the existing unchanged high-severity gate.

Build, static link/accessibility checks, and 46 unit tests pass. The initial Safari/WebKit run passed 14/14. After the development dependency patches, the parallel run passed 13/14 with one mobile-menu scroll-restoration timeout. That exact check passed in isolation; a full sequential confirmation passed 14/14. The timeout and every run are preserved separately; counts overlap and must not be summed. Manual browser review at 1280 × 800 and 390 × 844 confirms the new Home screenshot, working selector, no horizontal overflow, 44 px phone selector controls, and no browser warning/error logs.
