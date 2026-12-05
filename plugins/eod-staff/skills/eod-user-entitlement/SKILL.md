---
name: eod-user-entitlement
description: Explain why an Echo of Dreams user can or can't use a feature, what tier they're on, and whether a payment or Patreon pledge reached their account. Use when staff ask "why can't user N do X", "why did their Pro stop", "did their payment go through", or "what tier is this account on".
---

# Why can't this user…? (Echo of Dreams staff)

Connection: `eod-admin-beta-billing` (also on `eod-admin-beta`).

1. Get the **numeric user id**. There is no lookup by username (names aren't unique); ask for the id if you don't have it.
2. `explain_entitlement` with the id, and the feature key when the question is about one feature.
3. Read `reasons` **in order: the first one decides.** Grace is not expired (`commitment_grace` keeps the paid tier until
   `grace_until`); a Patreon delivery can be pending or claimed for another account; Premium answers every tiered
   feature's top tier but profile slots are paid per slot on every tier.
4. Answer in plain words: what the user has, why the feature is or isn't open, and the user's way forward. Don't name
   another account when a reason says a period was claimed elsewhere.
5. Money and credential changes aren't made here: they wait for a person's click in the console.
