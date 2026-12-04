// Checks public/verify.wasm against Node's crypto. Run: node cpp/test.mjs
import { readFileSync } from 'node:fs';
import { createHash, randomBytes } from 'node:crypto';

const { instance } = await WebAssembly.instantiate(readFileSync(new URL('../public/verify.wasm', import.meta.url)));
const w = instance.exports;
const mem = () => new Uint8Array(w.memory.buffer);
const sha = (bytes) => { mem().set(bytes, w.input()); w.sha256(bytes.length); return Buffer.from(mem().slice(w.output(), w.output() + 32)); };
const ref = (bytes) => createHash('sha256').update(bytes).digest();

let failures = 0;
for (const len of [0, 1, 3, 55, 56, 63, 64, 65, 119, 120, 1000, 4096, 65535]) {
  const data = randomBytes(len);
  if (!sha(data).equals(ref(data))) { failures++; console.log('sha256 mismatch at length', len); }
}
if (sha(Buffer.from('abc')).toString('hex') !== 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad') { failures++; console.log('abc vector failed'); }

function proofCheck(leaves, index, tamper = false) {
  let level = leaves.map(ref), i = index;
  const steps = [];
  while (level.length > 1) {
    if (level.length % 2) level = [...level, level[level.length - 1]];
    const sib = i % 2 ? level[i - 1] : level[i + 1];
    steps.push(Buffer.concat([Buffer.from([i % 2 ? 0 : 1]), sib]));
    const next = [];
    for (let k = 0; k < level.length; k += 2) next.push(ref(Buffer.concat([level[k], level[k + 1]])));
    level = next; i = Math.floor(i / 2);
  }
  const leaf = ref(leaves[index]);
  if (tamper) leaf[0] ^= 1;
  mem().set(Buffer.concat([leaf, level[0], ...steps]), w.input());
  return w.merkle_verify(steps.length);
}
const leaves = Array.from({ length: 7 }, (_, k) => Buffer.from('certificado-' + k));
for (let k = 0; k < leaves.length; k++) {
  if (proofCheck(leaves, k) !== 1) { failures++; console.log('valid proof rejected', k); }
  if (proofCheck(leaves, k, true) !== 0) { failures++; console.log('tampered proof accepted', k); }
}
console.log(failures ? `${failures} failures` : 'verify.wasm: all checks passed');
process.exit(failures ? 1 : 0);
