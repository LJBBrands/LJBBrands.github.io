# Approved Awy website release

The owner explicitly approved publishing the complete finished website update and verifying it live on desktop and mobile. This release uses the existing GitHub Pages workflow and hosting configuration. It does not change the app/backend, DNS, account credentials, or analytics provider.

## Release content

- A simplified seven-preview product presentation: iPhone Air and Duo Home, then staggered Spaces, Strings, Ripple, Challenges and iPad Profile Studio explanations.
- Current authentic app captures in the approved device frames; the Duo Home image and share card use the localized Dynamic Island cleanup requested by the owner.
- LJB Media Entertainment attribution throughout active copy, metadata, legal-page attributions and the immutable Air/Duo share card.
- Locally hosted Sora, correctly sized WebP variants, image preloads/priority, accessible navigation, consistent inquiry CTAs and validated form behavior.
- Expanded source/bundle credential checks and current OG/X image checks; patched development dependencies with zero known audit findings at release verification.
- Existing canonical Privacy and Terms pages remain linked, retaining their app policy dates and updating only company attribution.

## Intentionally incomplete setup is excluded

The new website-only policy texts still require the operator's state/country and an actual retention/deletion policy. They are preserved under `docs/drafts/`, not copied into `dist/`, and no unfinished policy or review note is presented on the public site. They remain documented for completion rather than being filled with invented legal facts.

No analytics account/provider identifier has been supplied, so the release does not activate analytics or present a nonfunctional cookie banner. These remain open checklist items; this release is not a claim of complete legal/privacy compliance.

## Formspree is already live

The approved provider changes were saved and read back: email required, Name 1–100 required, optional Organization ≤120 and Message ≤600, and the `ljbbrands.github.io` domain restriction. The single authorized live-site QA record, 184896514, has update consent `no`; Formspree marks its notification delivered. It is synthetic QA and must not be counted as a prospect. No additional real messages are part of release verification; automated form checks intercept the provider request.

## Release verification

Before publication: doctor, CI, production build, static site checks, secret scan, zero-finding dependency audit and Safari desktop/mobile regressions. The built artifact is checked to exclude policy drafts and editorial placeholders.

After publication: confirm the exact deployed commit/workflow, production HTML/asset references, current company/OG metadata, all seven images, mobile/desktop overflow, menus/CTAs, legal links, forms with mocked requests, and browser console/network errors. Save production screenshots and check results under the task's `outputs/website-release-approved/` directory. A successful build is not by itself evidence of a successful production update.

The owner's explicit publishing approval takes precedence over older repository guidance that described deployment as human-only. No security setting or approval requirement is disabled to complete the release.
