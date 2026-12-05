---
name: eod-report-problem
description: File a bug report, feedback, a feature request or a support ticket with Echo of Dreams for the user, or report someone else's content. Use when the user says "report this bug", "tell the devs", "I wish it could…", "I need a human", "my payment/account is broken", or "this public character breaks the rules".
---

# Report a problem to Echo of Dreams

Any `eod-user` connection. Everything files in the user's name and a person reads it; say so.

| What it is | Tool |
|---|---|
| Something broken | `file_report` |
| A wish for something that doesn't exist | `capture_feedback` with kind `feature_request` |
| An impression or friction | `capture_feedback` with kind `feedback` |
| Billing, account, or anything you can't resolve | `escalate_to_human` (with `category_id` from `list_intake_categories` when one clearly fits) |
| Someone else's content (underage-coded, harmful, stolen, spam, misrated) | `prepare_content_report` |

- First check `search_knowledge`: a how-to question gets answered, not filed.
- Write the report with what happened, what they expected, and the steps; no guesses dressed as facts.
- `list_my_filed` shows what the user already filed and its state.
