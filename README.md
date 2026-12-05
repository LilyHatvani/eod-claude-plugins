# Echo of Dreams plugins for Claude Code

Echo of Dreams' MCP connections for Claude Code, with skills that tell the model which connection and which tool fits a
task, in one install.

| Plugin | Connections | Who it's for |
|---|---|---|
| `eod-user` | `eod-user-beta` (everything) and `eod-user-beta-writing`, `-projects`, `-stories`, `-media`, `-notebook`, `-blog`, `-pages` | Anyone with an Echo of Dreams account |
| `eod-staff` | `eod-admin-beta` (everything) and `eod-admin-beta-moderation`, `-billing`, `-publications`, `-ops`, `-content`, `-users`, `-docs`, `-crisis`, `-library`, `-settings`, `-system` | Staff. Anyone can install it; every call checks the signed-in account's admin rights. |

The focused connections matter: their names tell the model which kind of work they hold, and some staff tools are only
listed on their focused connection.

## Install

In Claude Code:

```
/plugin marketplace add LilyHatvani/eod-claude-plugins
/plugin install eod-user@echo-of-dreams
/plugin install eod-staff@echo-of-dreams
```

Or from a terminal: `claude plugin marketplace add LilyHatvani/eod-claude-plugins`, then `claude plugin install eod-user@echo-of-dreams`.

## Sign in

Each connection signs in once. Run `/eod-user:sign-in` (and `/eod-staff:sign-in`): it walks through every connection
that still needs it, one browser approval each. Or sign in one at a time with `/mcp`, or in a terminal:

```
claude mcp login plugin:eod-user:eod-user-beta
```

Claude Code keeps and refreshes the tokens. What a connection may change is set by you in your account's
**Agents → Access** settings; reads always work, and writes follow the level you chose there.

## Skills

The plugins carry skills Claude loads when a task matches:

- `eod-user`: picking the connection (`echo-of-dreams`), creating a character, building a lorebook, debugging a story,
  organizing the gallery, reporting a problem.
- `eod-staff`: picking the connection (`echo-of-dreams-staff`), a health check, why a user can't use a feature, triaging
  reports, drafting an announcement, crisis response.

## Notes

- These are Claude Code plugins. They don't add connectors to claude.ai or the desktop app: add those in claude.ai's
  connector settings with the same addresses.
- If you already connected the same address another way (`claude mcp add`, or a claude.ai connector your Claude Code
  login brings in), you'll see its tools twice. Keep one.
- The addresses are the beta hosts (`beta-auth.echoofdreams.eu`, `beta-admin.echoofdreams.eu`), which are the live ones
  today.

## Keeping it current

Run `node scripts/check.mjs --eod <path to the Echo of Dreams repo>` before every push. It fails when a connection here
isn't a door the server maps (or a door is missing), or when a skill names a tool the server doesn't declare.
