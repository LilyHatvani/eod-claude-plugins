#!/usr/bin/env node
// Checks this repo against Echo of Dreams' source, so the plugins never name a door or a tool the server doesn't have.
//   node scripts/check.mjs --eod <path to an Echo of Dreams checkout>
// 1. Every door in plugins/*/.mcp.json is a door the server maps, and every door the server maps is in a plugin.
// 2. Every tool a skill or command names in backticks is a tool the server declares.
// Exit 1 with the list of mismatches; 0 when all hold.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const argIdx = process.argv.indexOf('--eod');
const eod = argIdx > 0 ? process.argv[argIdx + 1] : process.env.EOD_REPO;
if (!eod || !existsSync(join(eod, 'server'))) {
  console.error('usage: node scripts/check.mjs --eod <Echo of Dreams checkout> (or set EOD_REPO)');
  process.exit(2);
}
const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const walk = (dir, out = []) => {
  for (const n of readdirSync(dir)) {
    if (n === 'node_modules' || n === 'bin' || n === 'obj' || n.startsWith('.git')) continue;
    const p = join(dir, n);
    statSync(p).isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
};
const problems = [];

// --- 1. Doors -------------------------------------------------------------------------------------------------------
const userDoors = readFileSync(join(eod, 'server/EchoOfDreams.Core/Common/McpUserDoors.cs'), 'utf8');
const adminDoors = readFileSync(join(eod, 'server/EchoOfDreams.AdminAPI/Api/Mcp/AdminMcpProfiles.cs'), 'utf8');
const serverDoors = new Set([
  'beta-auth.echoofdreams.eu/mcp',
  ...[...userDoors.matchAll(/Profile\(\s*"([a-z0-9_]+)"/g)].map((m) => `beta-auth.echoofdreams.eu/mcp/user/${m[1]}`),
  'beta-admin.echoofdreams.eu/mcp',
  ...[...adminDoors.matchAll(/Id:\s*"([a-z0-9_]+)"/g)].map((m) => `beta-admin.echoofdreams.eu/mcp/admin/${m[1]}`),
]);
const pluginDoors = new Set();
for (const p of readdirSync(join(root, 'plugins'))) {
  const f = join(root, 'plugins', p, '.mcp.json');
  if (!existsSync(f)) continue;
  for (const [name, s] of Object.entries(JSON.parse(readFileSync(f, 'utf8')).mcpServers)) {
    const door = s.url.replace(/^https:\/\//, '');
    pluginDoors.add(door);
    if (!serverDoors.has(door)) problems.push(`plugins/${p}: ${name} points at ${s.url}, which the server doesn't map`);
  }
}
for (const d of serverDoors) if (!pluginDoors.has(d)) problems.push(`the server maps https://${d}, but no plugin carries it`);

// --- 2. Tools named in skills and commands ---------------------------------------------------------------------------
const declared = new Set();
for (const f of walk(join(eod, 'server')).filter((f) => f.endsWith('.cs') && !/Tests?[\\/]/.test(f))) {
  const t = readFileSync(f, 'utf8');
  for (const m of t.matchAll(/(?:McpServerTool\(\s*)?Name\s*=\s*"([a-z][a-z0-9_]+)"/g)) declared.add(m[1]);
}
// Backticked snake_case words that aren't tools: kinds, statuses, reasons, packs, settings.
const notTools = new Set(['grace_until', 'feature_request', 'category_id', 'before_message_id', 'run_tasks', 'commitment_grace', 'search_text']);
for (const f of walk(join(root, 'plugins')).filter((f) => f.endsWith('.md'))) {
  const t = readFileSync(f, 'utf8');
  for (const m of t.matchAll(/`([a-z][a-z0-9]*(?:_[a-z0-9]+)+)`/g)) {
    const name = m[1];
    if (notTools.has(name) || declared.has(name)) continue;
    problems.push(`${relative(root, f)}: \`${name}\` isn't a tool the server declares (renamed or removed?)`);
  }
}

if (problems.length) {
  console.error(`${problems.length} mismatch(es):\n- ` + [...new Set(problems)].join('\n- '));
  process.exit(1);
}
console.log(`ok: ${pluginDoors.size} doors match the server; every tool the skills name is declared (${declared.size} known)`);
