/**
 * Builds public/data/registry.json: one batch per graduation, each certificate with its
 * SHA-256 fingerprint and the Merkle proof that ties it to the batch root (the value that
 * gets anchored on Bitcoin with OpenTimestamps).
 *
 * The records below are demonstration placeholders. Run: node scripts/build-registry.ts
 */
import { createHash } from 'node:crypto';
import { writeFileSync } from 'node:fs';

type Fields = Record<string, string>;
interface Step { side: 0 | 1; hash: string }

const sha = (data: Buffer | string) => createHash('sha256').update(data).digest();
const canonical = (f: Fields) => JSON.stringify(Object.fromEntries(Object.keys(f).sort().map((k) => [k, f[k]])));

function batch(issuer: string, program: string, date: string, ids: string[]) {
  const records = ids.map((id) => {
    const fields: Fields = { cohorte: '2027', emisor: issuer, fecha: date, id, nombre: '[Nombre del estudiante]', programa: program };
    return { id, fields, hash: sha(canonical(fields)).toString('hex') };
  });
  // Merkle tree: parent = SHA-256(left || right); an odd node is paired with itself.
  const levels: Buffer[][] = [records.map((r) => Buffer.from(r.hash, 'hex'))];
  while (levels[levels.length - 1].length > 1) {
    const level = levels[levels.length - 1];
    const next: Buffer[] = [];
    for (let i = 0; i < level.length; i += 2) next.push(sha(Buffer.concat([level[i], level[i + 1] ?? level[i]])));
    levels.push(next);
  }
  const root = levels[levels.length - 1][0].toString('hex');
  return {
    issuer, program, date, root,
    anchor: { method: 'OpenTimestamps', block: null as number | null },
    records: records.map((r, index) => {
      const proof: Step[] = [];
      let i = index;
      for (const level of levels.slice(0, -1)) {
        const sibling = i % 2 ? level[i - 1] : (level[i + 1] ?? level[i]);
        proof.push({ side: i % 2 ? 0 : 1, hash: sibling.toString('hex') });
        i = Math.floor(i / 2);
      }
      return { ...r, proof };
    }),
  };
}

const registry = {
  note: 'Demonstration data. Real certificates are added when each cohort graduates.',
  batches: [
    batch('ONBTC', 'CUBO+', '2027-07-17', ['CP-2027-0040', 'CP-2027-0041', 'CP-2027-0042', 'CP-2027-0043']),
    batch('ANIA', 'CUBO_ai', '[fecha]', ['CAI-2027-0016', 'CAI-2027-0017', 'CAI-2027-0018', 'CAI-2027-0019']),
  ],
};

writeFileSync(new URL('../public/data/registry.json', import.meta.url), JSON.stringify(registry, null, 2) + '\n');
for (const b of registry.batches) console.log(`${b.issuer}: ${b.records.length} certificates, root ${b.root}`);
