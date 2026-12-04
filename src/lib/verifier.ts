/**
 * Browser side of the certificate verifier. The hashing and the Merkle proof check run in
 * public/verify.wasm, compiled from cpp/verify.cpp.
 */

interface VerifyExports {
  memory: WebAssembly.Memory;
  input(): number;
  output(): number;
  capacity(): number;
  sha256(length: number): void;
  merkle_verify(steps: number): number;
}

export interface ProofStep { side: 0 | 1; hash: string }

export interface Verifier {
  sha256Hex(text: string): string;
  merkleCheck(leafHex: string, rootHex: string, proof: ProofStep[]): { ok: boolean; computedRoot: string };
}

const toHex = (bytes: Uint8Array) => Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
const fromHex = (hex: string) => Uint8Array.from(hex.match(/../g) ?? [], (h) => parseInt(h, 16));

/** Same canonical form used when certificates are issued: keys sorted, no spaces. */
export function canonical(fields: Record<string, string>): string {
  return JSON.stringify(Object.fromEntries(Object.keys(fields).sort().map((k) => [k, fields[k]])));
}

export async function loadVerifier(wasmUrl: string): Promise<Verifier> {
  const { instance } = await WebAssembly.instantiateStreaming(fetch(wasmUrl), {});
  const w = instance.exports as unknown as VerifyExports;
  const memory = () => new Uint8Array(w.memory.buffer);
  return {
    sha256Hex(text) {
      const bytes = new TextEncoder().encode(text);
      if (bytes.length > w.capacity()) throw new Error('data too large');
      memory().set(bytes, w.input());
      w.sha256(bytes.length);
      return toHex(memory().slice(w.output(), w.output() + 32));
    },
    merkleCheck(leafHex, rootHex, proof) {
      const buffer = new Uint8Array(64 + proof.length * 33);
      buffer.set(fromHex(leafHex), 0);
      buffer.set(fromHex(rootHex), 32);
      proof.forEach((step, i) => {
        buffer[64 + i * 33] = step.side;
        buffer.set(fromHex(step.hash), 65 + i * 33);
      });
      memory().set(buffer, w.input());
      const ok = w.merkle_verify(proof.length) === 1;
      return { ok, computedRoot: toHex(memory().slice(w.output(), w.output() + 32)) };
    },
  };
}

/** Groups a hex fingerprint as "f993 3316 46b1 …" like on the printed certificate. */
export const groupHex = (hex: string) => hex.match(/.{1,4}/g)?.join(' ') ?? hex;
