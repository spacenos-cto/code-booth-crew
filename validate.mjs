// Checks app.json against the Kiro Crew manifest rules (kiro.dev/docs/crew/apps/manifest).
import { existsSync, readFileSync } from 'node:fs';
import { resolve, relative } from 'node:path';
const m = JSON.parse(readFileSync('app.json', 'utf8'));
const errs = [];
for (const f of ['name', 'version', 'displayName', 'description']) if (typeof m[f] !== 'string' || !m[f].trim()) errs.push(`missing ${f}`);
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(m.name)) errs.push('name not kebab-case');
if (!/^\d+\.\d+\.\d+$/.test(m.version)) errs.push('version not X.Y.Z');
const inside = (p) => !relative('.', resolve(p)).startsWith('..') && !p.startsWith('/');
for (const p of [...(m.agents ?? []), ...(m.skills ?? []), m.ui?.entry].filter(Boolean)) {
  if (!inside(p)) errs.push(`path escapes app root: ${p}`);
  if (!existsSync(p)) errs.push(`missing file: ${p}`);
}
for (const a of m.agents ?? []) {
  const j = JSON.parse(readFileSync(a, 'utf8'));
  for (const f of ['name', 'prompt']) if (!j[f]) errs.push(`${a}: missing ${f}`);
}
for (const s of m.skills ?? []) {
  const t = readFileSync(`${s}/SKILL.md`, 'utf8');
  if (!/^---\n[\s\S]*?name:[\s\S]*?description:[\s\S]*?\n---/.test(t)) errs.push(`${s}/SKILL.md: bad frontmatter`);
}
for (const p of m.ui?.pages ?? []) if (!p.route || !p.label) errs.push('ui page needs route and label');
console.log(errs.length ? `INVALID\n${errs.join('\n')}` : 'app.json valid: ' + `${m.name}@${m.version}, ${m.agents.length} agent, ${m.skills.length} skill, UI ${m.ui.entry}`);
process.exit(errs.length ? 1 : 0);
