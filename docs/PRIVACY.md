# Privacy

This document is an engineering boundary, not a published legal policy. Do not treat it as legal review.

## Current public collection

The website submits waitlist, update, and investor/partner requests to the owner-provided Formspree endpoint. Fields are name, email, interest, optional organization/message, and explicit update consent. Formspree stores submissions; its dashboard controls notifications and retention. The owner selected `dev.ljbmedia@gmail.com` as the notification inbox. No credentials or submission lists are shipped to the browser. Direct contact uses the same mailbox.

Consent defaults to unchecked and is required for Updates. Waitlist and investor inquiries do not imply update consent. A successful request does not create an Awy account, guarantee access, or configure newsletter delivery. The form displays success only after a successful service response and preserves fields on failure. A honeypot supplements Formspree spam filtering.

Do not add fields that collect:

- government IDs
- bank or brokerage account numbers
- exact personal net worth
- confidential portfolio companies
- documents that belong in a private data room

If an investor inquiry form is added later, keep it to necessary professional contact fields (name, organization, email, product of interest, short message). Optional role, stage, or check-size **ranges** are acceptable. Free-text should warn people not to paste confidential materials.

## Analytics

No analytics provider is configured in this repository. Adding one is a **human-only** operation: it needs a named tool, a data-retention note, and a consent/compliance decision before any script is shipped.

The December 27 website audit explicitly requests analytics setup, but the provider/account is not yet identified. Do not describe analytics as active. Normal-visit browser checks found no third-party requests, cookies, local storage, or session storage after locally hosting Sora. The tracker-free site has no optional-cookie popup. Reassess consent for the actual analytics or CAPTCHA setup before enabling it. See `WEBSITE-ANALYTICS-AND-FORMS-2026-12-27.md` for the remaining setup and verification steps.

## Legal pages

`/privacy/` and `/terms/` are existing Awy-oriented pages. Replacing or publishing new legal policy is human-only. Agents may fix contact email consistency and broken links; they may not invent policy language.

The website footer and inquiry form link to the existing `/privacy/` and `/terms/` pages, using the confirmed LJB Media Entertainment attribution. The new website-only policy drafts are preserved under `docs/drafts/` and excluded from the built public website while retention and jurisdiction facts remain unconfirmed. Their incomplete editorial notes must not be presented as finalized public policy. The owner approved publication of the completed website release; this does not supply missing legal facts or activate analytics. See `WEBSITE-POLICY-REVIEW-2026-12-27.md`.

## Owner-confirmed publication follow-up

The owner supplied Florida, United States, and waitlist retention until spring 2027 and approved the full website publication. The website-specific policies are published at `/website-privacy/` and `/website-terms/`, replacing the earlier draft-only status above. Existing app policy versions remain separate. Spring 2027 is a retention period, not a release date. No exact deletion day or automated purge was configured; Formspree/inbox cleanup remains an operator task. Inquiry/update retention beyond the waitlist was not specified. Analytics remains inactive.
