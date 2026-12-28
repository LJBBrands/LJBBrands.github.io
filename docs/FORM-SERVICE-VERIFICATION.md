# Awy form-service verification

## Approved changes are live

The owner explicitly approved all four Formspree changes and one QA email test. They have now been applied to Awy Website Signups (`xoevalpq`) through the authenticated Formspree UI.

| Setting                | Verified result                                                |
| ---------------------- | -------------------------------------------------------------- |
| Form enabled           | On                                                             |
| Submission Archive     | On                                                             |
| Formshield             | On; provider-side spam filtering                               |
| CAPTCHA                | Disabled; unchanged                                            |
| Email                  | Required; existing email validation retained                   |
| Name                   | Required, minimum 1, maximum 100 characters                    |
| Organization           | Optional, maximum 120 characters; no minimum configured        |
| Message                | Optional, maximum 600 characters; no minimum configured        |
| Work-email restriction | Off; consumer email providers are not excluded by this setting |
| Allowed domain         | `ljbbrands.github.io` and its subdomains                       |
| Notification recipient | `dev.ljbmedia@gmail.com`                                       |

The workflow was reloaded, then each Text validation's settings were reopened to confirm its stored lengths and Required state. The project settings were also reloaded to confirm the saved domain restriction. No plan, recipient, credentials, CAPTCHA, archive or newsletter setting was changed.

These form-service settings are live independently of the website draft, which has **not** been deployed. No new form field or endpoint was introduced.

## Single authorized QA test

Exactly one test was submitted through the existing **live HTTPS website**, `https://ljbbrands.github.io/#get-involved`, after the domain restriction was saved. This exercises the real allowed origin instead of bypassing the restriction from a local script.

The website displayed its successful receipt message. Formspree archived submission **184896514** with these values:

```text
name: Awy Website QA
email: dev.ljbmedia@gmail.com
interest: waitlist
subject: Awy waitlist request
message: Website QA delivery test. Please ignore this synthetic request; do not add it to the waitlist or update list.
updates_consent: no
```

The subject field is the live website's existing automatic value; the Name and Message identify this as synthetic QA. The optional updates checkbox was unchecked, and the honeypot was empty before submission.

The submission details showed `_status` for `dev.ljbmedia@gmail.com` as **delivered**. This is provider delivery evidence, not an independent inspection of the recipient's mailbox, folder placement, or reading of the email. No second test or newsletter opt-in was sent. This record must not be counted as a genuine prospect or user signup.

## Approval trail

An earlier attempt to save the Name rule was rejected by automatic approval review because it considered the prior request inspection-only. That unsaved dialog was closed, and no workaround was attempted. The owner then explicitly approved all four changes and the QA test. The approved UI writes completed successfully; the earlier block is resolved for this scope.

## Verification limits and remaining website work

- The stored rules, domain setting and one valid production-origin submission were verified. No additional malformed, oversized, off-domain, load or rate-limit test submissions were sent under the one-test authorization.
- The free-plan UI states that only 30 days of submission history can be viewed/searched/exported. Older entries remain listed behind an archive-limit message. This is an access/history limit, not evidence that all old data is automatically deleted after 30 days.
- The operator's applicable state/country and chosen retention/deletion process for Formspree and the inbox remain unconfirmed. A proposed duration is not an active policy or an implemented deletion process.
- Analytics provider/account selection and corresponding policy/consent work remain separate.

The current evidence is recorded in `outputs/formspree-account-verification/applied-and-tested.json`, alongside the preserved pre-approval receipt. The website implementation and iOS/backend code were not edited in this follow-up.
