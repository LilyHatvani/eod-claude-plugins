---
description: Sign in to every Echo of Dreams staff connection that isn't signed in yet, one browser approval each.
---

Sign the user in to each Echo of Dreams staff connection from the `eod-staff` plugin that still needs it.

1. Run `claude mcp list` and keep the `plugin:eod-staff:…` connections marked as needing authentication. If none are,
   say everything is signed in and stop.
2. Tell the user how many there are, and that each one opens a browser tab where they approve it with their Echo of
   Dreams staff account.
3. For each connection, in this order — `eod-admin-beta`, then `-ops`, `-moderation`, `-billing`, `-publications`,
   `-content`, `-users`, `-docs`, `-crisis`, `-library`, `-settings`, `-system` — run
   `claude mcp login plugin:eod-staff:<connection>` and wait for it to finish before starting the next (they share one
   callback port). Allow a few minutes each.
4. If one fails or times out, say which and carry on with the rest.
5. Finish with `claude mcp list` and report which connections are signed in now. The new tools are usable after
   `/reload-plugins` or in a new session.
