# Analytics and form-service follow-up — December 27, 2026

## Current state

There is no analytics provider, analytics account identifier, analytics script, tracking pixel, optional tracking cookie or browser-storage identifier in the website. Normal-visit request and storage checks are recorded in the audit artifacts. Sora fonts are now hosted locally. No newsletter or analytics account has been created, no subscription has been purchased, and no live inquiry has been submitted during this audit.

The owner has been asked whether an existing analytics account is available. Provider selection and account access remain unresolved. Do not put a fake identifier in a script or describe an inactive integration as operational.

## Analytics setup once an account is identified

1. Confirm the provider, the actual website project and its **public** script/measurement identifier. Keep account/admin credentials outside the frontend.
2. Document the actual data collected, vendor, processing/retention settings, intended markets, and whether consent is required. A cookie-free label alone does not settle every privacy obligation.
3. Start with aggregate page views and a minimal conversion funnel: `interest_opened` and `interest_submitted` after a successful service response. Never record names, email addresses, organization/message content, full query strings, or form values. Suppress development and local-preview traffic.
4. If optional tracking requires consent, load no tracking script, set no analytics storage, and send no analytics events until acceptance. Provide equally accessible Accept/Reject choices and a persistent way to change consent; test rejection, withdrawal and reload behavior. Keep newsletter/update consent separate.
5. Verify real requests and the provider dashboard before calling the setup complete. Confirm successful forms are counted once, failed/rejected submissions are not conversions, and no personal form data enters analytics.

No cookie popup is added to the current tracker-free site. Reassess it when the actual analytics/CAPTCHA configuration is known, rather than adding an empty banner that controls nothing.

## Formspree changes applied after explicit owner approval

Form `xoevalpq` is enabled, Submission Archive is on, and Formshield server-side spam filtering is enabled. The notification workflow is configured for `dev.ljbmedia@gmail.com`. CAPTCHA remains disabled, and Require work email remains off. No paid plan, recipient, archive, credentials or newsletter setting was changed.

After the owner's explicit approval, the live account now requires email and Name (1–100 characters), limits optional Organization to 120 and optional Message to 600, and restricts submissions to `ljbbrands.github.io` and its subdomains. Stored field limits and the domain value were read back after reload. The existing public endpoint and field names are unchanged.

Exactly one authorized QA submission was sent from the live website, accepted by the website, and archived as submission **184896514**. Its `updates_consent` is `no`. Formspree reports the notification to `dev.ljbmedia@gmail.com` as **delivered**. Actual inbox/folder placement was not independently inspected. See `FORM-SERVICE-VERIFICATION.md` for exact values and evidence.

The earlier automatic-review rejection of the Name rule is preserved in the approval trail. The owner subsequently approved the exact changes, and the saved UI state is now verified. No bypass was used.

Browser validation and honeypot checks supplement these provider controls. No extra invalid/off-domain/load tests or second delivery message were sent. Retention and jurisdiction still require owner confirmation. The plan's 30-day archive visibility limit is not a confirmed deletion/retention policy. The website draft remains unpublished.

Provider references:

- [Honeypot filtering](https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering)
- [Domain restriction](https://help.formspree.io/articles/form-and-project-settings/restrict-to-domain)
- [Form rules](https://help.formspree.io/articles/advanced-features/form-rules/)
- [System limits](https://help.formspree.io/articles/form-and-project-settings/system-limits)
- [Turnstile integration](https://help.formspree.io/articles/form-and-project-settings/protecting-your-forms-with-cloudflare-turnstile)
