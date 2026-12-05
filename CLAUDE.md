# eod-claude-plugins

Claude Code plugins for Echo of Dreams' MCP doors: `.mcp.json` per plugin (the connections), `skills/` (when to use
which connection and tool), `commands/` (sign-in). The doors and tools are defined in the Echo of Dreams repository;
this repo only points at them and explains them.

## Before every push

1. `node scripts/check.mjs --eod <Echo of Dreams checkout>`. It must pass: every door matches the server's door tables
   (`McpUserDoors.cs`, `AdminMcpProfiles.cs`) and every tool a skill names in backticks is declared by the server.
2. `claude plugin validate .` and `claude plugin validate plugins/<each>`.
3. If a door, a tool's name, what a tool does, or what needs a person's approval changed on the server, update the skill
   that mentions it, in the same push. A skill that names the right tool but describes old behaviour passes the check
   and still misleads the model: read the skills against the change.
4. Bump `version` in the touched plugin's `plugin.json`.

## Writing skills

- One task per skill, named for what the user asks ("why did my character forget X"), with the exact tools in order and
  the connection that carries them.
- Say what waits for the person (approval links, staged proposals) and never promise an action the tools don't do.
- Point at the server's own rules (`eod://doctrine/<family>`, `search_knowledge`) instead of copying them: they change
  on the server.
- No user content, secrets or internal URLs beyond the public MCP hosts.
