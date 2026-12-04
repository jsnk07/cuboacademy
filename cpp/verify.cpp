// Certificate verifier for CUBO+ Academy, compiled to WebAssembly (see cpp/build.sh).
//
// Exports:
//   input()            pointer to the shared input buffer
//   output()           pointer to the 32-byte output buffer
//   capacity()         size of the input buffer in bytes
//   sha256(len)        SHA-256 of input[0..len) -> output
//   merkle_verify(n)   checks a Merkle proof laid out in input as
//                      leaf[32] | root[32] | n x (side[1] | sibling[32])
//                      side 0: sibling is on the left, side 1: on the right.
//                      Each parent is SHA-256(left || right). Returns 1 if the
//                      proof leads to root, 0 otherwise; output holds the computed root.
//
// Freestanding: no standard library, no allocation, no imports.

typedef unsigned char u8;
typedef unsigned int u32;
typedef unsigned long long u64;

extern "C" {
void *memcpy(void *dst, const void *src, unsigned long n) {
    u8 *d = static_cast<u8 *>(dst);
    const u8 *s = static_cast<const u8 *>(src);
    while (n--) *d++ = *s++;
    return dst;
}
void *memset(void *dst, int value, unsigned long n) {
    u8 *d = static_cast<u8 *>(dst);
    while (n--) *d++ = static_cast<u8>(value);
    return dst;
}
}

namespace {

const u32 K[64] = {
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2};

inline u32 rotr(u32 x, u32 n) { return (x >> n) | (x << (32 - n)); }

struct Sha256 {
    u32 h[8];
    u8 block[64];
    u32 used;
    u64 bits;

    Sha256() : used(0), bits(0) {
        const u32 init[8] = {0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
                             0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19};
        for (int i = 0; i < 8; i++) h[i] = init[i];
    }

    void compress(const u8 *p) {
        u32 w[64];
        for (int i = 0; i < 16; i++)
            w[i] = (u32(p[4 * i]) << 24) | (u32(p[4 * i + 1]) << 16) | (u32(p[4 * i + 2]) << 8) | u32(p[4 * i + 3]);
        for (int i = 16; i < 64; i++) {
            u32 s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >> 3);
            u32 s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >> 10);
            w[i] = w[i - 16] + s0 + w[i - 7] + s1;
        }
        u32 a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], k = h[7];
        for (int i = 0; i < 64; i++) {
            u32 t1 = k + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i];
            u32 t2 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c));
            k = g; g = f; f = e; e = d + t1; d = c; c = b; b = a; a = t1 + t2;
        }
        h[0] += a; h[1] += b; h[2] += c; h[3] += d; h[4] += e; h[5] += f; h[6] += g; h[7] += k;
    }

    void update(const u8 *data, u32 len) {
        bits += u64(len) * 8;
        while (len--) {
            block[used++] = *data++;
            if (used == 64) { compress(block); used = 0; }
        }
    }

    void finish(u8 *out) {
        u64 total = bits;
        u8 one = 0x80, zero = 0;
        update(&one, 1);
        while (used != 56) update(&zero, 1);
        for (int i = 7; i >= 0; i--) block[used++] = u8(total >> (8 * i));
        compress(block);
        for (int i = 0; i < 8; i++) {
            out[4 * i] = u8(h[i] >> 24); out[4 * i + 1] = u8(h[i] >> 16);
            out[4 * i + 2] = u8(h[i] >> 8); out[4 * i + 3] = u8(h[i]);
        }
    }
};

void sha256(const u8 *data, u32 len, u8 *out) {
    Sha256 s;
    s.update(data, len);
    s.finish(out);
}

u8 in_buf[1 << 16];
u8 out_buf[32];

}  // namespace

extern "C" {

__attribute__((export_name("input"))) u8 *input() { return in_buf; }
__attribute__((export_name("output"))) u8 *output() { return out_buf; }
__attribute__((export_name("capacity"))) u32 capacity() { return sizeof in_buf; }

__attribute__((export_name("sha256"))) void sha256_input(u32 len) {
    if (len > sizeof in_buf) len = sizeof in_buf;
    sha256(in_buf, len, out_buf);
}

__attribute__((export_name("merkle_verify"))) int merkle_verify(u32 steps) {
    if (64 + steps * 33 > sizeof in_buf) return 0;
    u8 cur[32], pair[64];
    memcpy(cur, in_buf, 32);
    const u8 *root = in_buf + 32;
    const u8 *step = in_buf + 64;
    for (u32 i = 0; i < steps; i++, step += 33) {
        if (step[0] == 0) { memcpy(pair, step + 1, 32); memcpy(pair + 32, cur, 32); }
        else { memcpy(pair, cur, 32); memcpy(pair + 32, step + 1, 32); }
        sha256(pair, 64, cur);
    }
    memcpy(out_buf, cur, 32);
    u8 diff = 0;
    for (int i = 0; i < 32; i++) diff |= u8(cur[i] ^ root[i]);
    return diff == 0;
}

}
