/**
 * Adds the multiple-choice questions (scripts/questions.ts) to the classroom data.
 * Each lesson gets `check` {q, o, a, e}; each module self-check item becomes {q, o, a, e},
 * keeping the guide's question and using the guide's answer as the explanation.
 * Options are shuffled deterministically, so rebuilding gives the same order.
 *
 *   node scripts/build-quiz.ts [public/data/aula.json]
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { QUESTIONS } from './questions.ts';

const path = process.argv[2] ?? new URL('../public/data/aula.json', import.meta.url).pathname;
const data = JSON.parse(readFileSync(path, 'utf8'));

/** Mulberry32 seeded from SHA-256 of the question key. */
function shuffle(options: string[], seed: string): { o: string[]; a: number } {
  let s = createHash('sha256').update(seed).digest().readUInt32LE(0);
  const rand = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const order = options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { o: order.map((i) => options[i]), a: order.indexOf(0) };
}

let count = 0;
for (const school of ['cubo', 'ai'] as const) {
  for (const lang of ['es', 'en'] as const) {
    for (const m of data[school][lang]) {
      const spec = QUESTIONS[school][m.id];
      if (spec.lessons.length !== m.lessons.length) throw new Error(`${school} ${m.id}: ${spec.lessons.length} questions for ${m.lessons.length} lessons`);
      if (spec.module.length !== m.quiz.length) throw new Error(`${school} ${m.id}: module options do not match the guide's self-check`);
      m.lessons.forEach((lesson: { check?: unknown }, i: number) => {
        const { q, o, e } = spec.lessons[i][lang];
        lesson.check = { q, ...shuffle(o, `${school}|${m.id}|L${i}`), e };
      });
      m.quiz = m.quiz.map((item: { q: string; a: unknown; e?: string }, i: number) => ({
        q: item.q,
        ...shuffle(spec.module[i][lang], `${school}|${m.id}|Q${i}`),
        e: typeof item.a === 'string' ? item.a : item.e,
      }));
      if (lang === 'es') count += m.lessons.length + m.quiz.length;
    }
  }
}
writeFileSync(path, JSON.stringify(data));
console.log(`${count} questions per language`);
