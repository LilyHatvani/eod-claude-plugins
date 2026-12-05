---
name: eod-crisis-response
description: Act fast on harmful content or a compromised account on Echo of Dreams — take content down, ban or sign out an account, stop a bot, contain a picture, hide a comment, or request a delete. Use when staff say "take this down now", "ban this account", "sign them out everywhere", "stop this bot", or "hide this comment".
---

# Crisis response (Echo of Dreams staff)

Connection: `eod-admin-beta-crisis`. These actions **land at once**.

1. **Confirm the target** with the person before every call: the exact id or link, what it is, and the action. Read it
   back; one wrong id takes down the wrong thing.
2. **Pick the least that stops the harm:** hide a comment or contain a picture before a take-down; sign an account out
   (`revoke_sessions`) before a ban when the account itself may be compromised; `stop_bot_instance` for a runaway bot.
3. **Act:** `take_down_content`, `ban_account`, `revoke_sessions`, `stop_bot_instance`, `contain_picture`,
   `hide_comment`. Protective actions are open to any staffer with access; undoing them (restoring, lifting a ban)
   needs the owning area at a higher level, in the console.
4. **Deletes wait:** `delete_content` returns an approval link for a person's click. Give it and stop.
5. **Report** what was done, to what, and what still needs a human (a ticket, a reply to the reporter, a restore).
