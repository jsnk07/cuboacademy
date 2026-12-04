/**
 * Sanity checks for the published data: every lesson has a valid check question, every
 * module has its 5-question self-check, and every certificate's fingerprint and Merkle
 * proof lead to its batch root. Run: node scripts/check-data.ts
 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const read = (p: string) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const sha = (b: Buffer | string) => createHash('sha256').update(b).digest();
const problems: string[] = [];

const aula = read('../public/data/aula.json');
for (const school of ['cubo', 'ai']) {
  for (const lang of ['es', 'en']) {
    const modules = aula[school][lang];
    if (modules.length !== 5) problems.push(`${school}/${lang}: ${modules.length} modules`);
    for (const m of modules) {
      for (const l of m.lessons) {
        if (!l.blocks.length) problems.push(`${school}/${lang} ${l.id}: no content`);
        const c = l.check;
        if (!c || c.o.length !== 4 || c.a < 0 || c.a > 3) problems.push(`${school}/${lang} ${l.id}: bad check question`);
      }
      if (m.quiz.length !== 5 || m.quiz.some((q: { o: string[]; a: number }) => q.o.length !== 4 || q.a < 0 || q.a > 3)) problems.push(`${school}/${lang} ${m.id}: bad self-check`);
    }
  }
}

const registry = read('../public/data/registry.json');
for (const batch of registry.batches) {
  for (const r of batch.records) {
    const canonical = JSON.stringify(Object.fromEntries(Object.keys(r.fields).sort().map((k) => [k, r.fields[k]])));
    if (sha(canonical).toString('hex') !== r.hash) problems.push(`${r.id}: fingerprint does not match its fields`);
    let cur = Buffer.from(r.hash, 'hex');
    for (const step of r.proof) {
      const sib = Buffer.from(step.hash, 'hex');
      cur = sha(step.side === 0 ? Buffer.concat([sib, cur]) : Buffer.concat([cur, sib]));
    }
    if (cur.toString('hex') !== batch.root) problems.push(`${r.id}: Merkle proof does not reach the batch root`);
  }
}

if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('data: lessons, questions and certificate registry check out');
