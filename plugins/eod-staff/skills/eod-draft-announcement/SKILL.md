---
name: eod-draft-announcement
description: Draft an Echo of Dreams announcement, banner or social post about what shipped, staged invisible for a person to publish. Use when staff ask to "announce this feature", "write the release post", "draft a banner", "write a dev log", or "post about the update".
---

# Draft an announcement (Echo of Dreams staff)

Connection: `eod-admin-beta-publications` (announcements and banners are also on `eod-admin-beta`).

1. **No twins:** `list_announcements` first. If one exists for this ship, `get_announcement` and `update_announcement`
   it instead of drafting a second.
2. **Ground it:** write only what actually shipped, from the change itself (commits, docs), never from memory. No
   invented dates, prices or availability.
3. **Voice by type:** a Dev Log is the developer's own first-person voice; News, New Feature, Creator Highlight,
   Maintenance and Event use the platform's plain, warm, concrete voice, never hype. `search_knowledge` for the brand
   voice entry if unsure.
4. **Draft:** `draft_announcement` (the summary is a one-line card hook, not the first paragraph repeated), `draft_banner`,
   or `draft_social_post` on the publications connection. A Maintenance notice goes out with comments off.
5. **Hand over:** everything lands invisible. Say it's staged and that publishing, activating a banner or posting is a
   person's click in the console.
