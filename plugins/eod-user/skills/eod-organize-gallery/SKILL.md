---
name: eod-organize-gallery
description: Organize, caption, rate, move, import or upload pictures in the user's Echo of Dreams gallery. Use when the user asks to "sort my pictures", "make folders for my characters", "upload this image", "import this picture from a link", "caption my images", or "link a picture to my character".
---

# Organize the gallery on Echo of Dreams

Connection: `eod-user-beta-media` (uploads live only here; `eod-user-beta` has the rest).

1. **Orient.** `get_media_overview`: storage used and left, the folder tree, unused and unrated pictures, proposals
   already waiting.
2. **Read before moving.** `list_my_images` (filter by folder, search, rating). Each image's `copyPath` is a `g://`
   address that names its folder, so a move breaks it: search the user's own content for the path
   (`list_my_entities` with the path as search text) and tell them what would break before the move.
3. **Change.** `propose_media_folder` for folders; `propose_image_changes` for moves, captions, ratings and links to a
   character; `propose_image_import` to bring a picture in from a link; `upload_image` for a file. Read each reply:
   `staged` (give the review link) or `applied`, and pass on every notice (an address that breaks or appears, a public
   folder).
4. Nothing here deletes, publishes, makes a folder public, lowers a rating or changes moderation state; say so if the
   user asks for one of those.
