---
name: eod-build-lorebook
description: Build or extend an Echo of Dreams lorebook for a world or character, and test which entries fire. Use when the user asks to "write a lorebook", "add lore entries", "turn my worldbuilding notes into a lorebook", "why didn't my lorebook entry trigger", or "set up keywords for my world".
---

# Build a lorebook on Echo of Dreams

Connection: `eod-user-beta-writing` for writing; `eod-user-beta-stories` for testing against a real chat.

1. **The pattern.** `search_knowledge` for "world index" and "lorebook" and follow what it says: one always-on index
   entry naming each key element briefly, plus one keyword-triggered entry per element with the detail. Cite the entries
   you used by name.
2. **Shape.** `describe_entity_kind` with `lorebook` before drafting.
3. **Draft.** A new lorebook: `propose_entity`. Entries into an existing one: `get_my_entity` for the lorebook, then
   `propose_lorebook_entries`. Give each entry real keywords (names, aliases, the words a reader would type), not
   only the title.
4. **Attach.** Bind it to the character or package with `propose_binding` if the user wants it there.
5. **Test.** `simulate_lorebook_activation` with a sample message shows which entries would fire and why. For "why
   didn't it fire in my story", `get_recent_activations` on the story shows what actually fired per turn.
6. **Report** staged versus applied, as the reply says.

Use only what the user gave you as lore; mark gaps and ask instead of filling them.
