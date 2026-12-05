# Echo of Dreams plugins for Claude Code

Two plugins that add Echo of Dreams' MCP connections to Claude Code in one install, instead of one `claude mcp add` per connection.

| Plugin | Connections | Who it's for |
|---|---|---|
| `eod-user` | `eod-user-beta` (everything) and `eod-user-beta-writing`, `-projects`, `-stories`, `-media`, `-notebook`, `-blog`, `-pages` | Anyone with an Echo of Dreams account |
| `eod-staff` | `eod-admin-beta` (everything) and `eod-admin-beta-moderation`, `-billing`, `-publications`, `-ops`, `-content`, `-users`, `-docs`, `-crisis`, `-library`, `-settings`, `-system` | Staff. Anyone can install it; every call checks the signed-in account's admin rights. |

## Install

In Claude Code:

```
/plugin marketplace add LilyHatvani/eod-claude-plugins
/plugin install eod-user@echo-of-dreams
/plugin install eod-staff@echo-of-dreams
```

Or from a terminal: `claude plugin marketplace add LilyHatvani/eod-claude-plugins`, then `claude plugin install eod-user@echo-of-dreams`.

## Sign in

Each connection signs in on its own, once. Run `/mcp`, pick a connection marked as needing authentication, and approve it in the browser with your Echo of Dreams account. Tokens are stored and refreshed by Claude Code.

What a connection may change is set by you in your account's **Agents → Access** settings; reads always work, and writes follow the level you chose there.

## Notes

- These are Claude Code plugins. They don't add connectors to claude.ai or the desktop app: add those in claude.ai's connector settings with the same addresses.
- If you already added a connection by hand with the same name, remove one of them so you don't run it twice.
- The addresses are the beta hosts (`beta-auth.echoofdreams.eu`, `beta-admin.echoofdreams.eu`), which are the live ones today.
