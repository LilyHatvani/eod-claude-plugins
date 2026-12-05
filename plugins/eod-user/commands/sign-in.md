---
description: Sign in to every Echo of Dreams user connection that isn't signed in yet, one browser approval each.
---

Sign the user in to each Echo of Dreams connection from the `eod-user` plugin that still needs it.

1. Run `claude mcp list` and keep the `plugin:eod-user:…` connections marked as needing authentication. If none are,
   say everything is signed in and stop.
2. Tell the user how many there are, and that each one opens a browser tab where they approve it with their Echo of
   Dreams account (the first may also ask them to sign in).
3. For each connection, in this order — `eod-user-beta`, then `-writing`, `-projects`, `-stories`, `-media`,
   `-notebook`, `-blog`, `-pages` — run `claude mcp login plugin:eod-user:<connection>` and wait for it to finish
   before starting the next (they share one callback port). Allow a few minutes each.
4. If one fails or times out, say which and carry on with the rest.
5. Finish with `claude mcp list` and report which connections are signed in now. The new tools are usable after
   `/reload-plugins` or in a new session.
