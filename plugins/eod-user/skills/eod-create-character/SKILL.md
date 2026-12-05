---
name: eod-create-character
description: Create or edit an Echo of Dreams character (or a mode, greeting, lorebook or package) for the user and get it ready to publish. Use when the user asks to "make a character", "write a character card", "add a greeting", "import my character", "edit my character's description", or "publish my character" on Echo of Dreams.
---

# Create or edit a character on Echo of Dreams

Connection: `eod-user-beta-writing` (or `eod-user-beta`).

1. **Orient.** `get_library_overview` shows what the user already has and what's pending. `describe_my_access` says
   whether writes stage for review (*ask first*) or apply (*trusted*); tell the user which.
2. **Learn the shape.** `describe_entity_kind` with the kind (`character`, `mode`, `greeting`, `lorebook`, `package`)
   before drafting. Never guess field names.
3. **Tags.** Tags are catalog names, not labels: `list_tag_catalog` for the kind, then copy names exactly. A character
   the user will publish needs exactly one `Pronouns*` tag, taken from what the character's text says; ask if it's
   unclear, never guess.
4. **Draft.** New: `propose_character` (or `propose_entity` for other kinds, `propose_greeting`, `propose_mode`,
   `propose_package`). Edit: `get_my_entity` first and pass its version in `propose_entity_edit`. A tag list replaces
   the whole set, so send the full list.
5. **Say what happened.** The reply says `staged` (waiting in Agent proposals: give the user the review link) or
   `applied`. Never call a draft published.
6. **Check before publishing.** `precheck_content` is free and advisory. For a package, `check_package_readiness` is
   the work list.
7. **Publish.** `submit_for_publish` (or `set_visibility`) returns an approval link: give it to the user and stop, then
   `approval_status` with its id. Public characters are reviewed by people before they're listed.

Write in the user's voice for their character; ask what they want rather than inventing lore they didn't give you.
