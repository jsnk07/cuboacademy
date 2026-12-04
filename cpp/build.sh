#!/usr/bin/env sh
# Compiles cpp/verify.cpp to public/verify.wasm. Needs clang++ and wasm-ld (LLVM 15 or newer).
set -eu
cd "$(dirname "$0")/.."
mkdir -p public
clang++ --target=wasm32 -std=c++17 -O2 -ffreestanding -fno-exceptions -fno-rtti -nostdlib \
  -Wall -Wextra \
  -Wl,--no-entry -Wl,--strip-all -Wl,--export-memory \
  -o public/verify.wasm cpp/verify.cpp
echo "public/verify.wasm: $(wc -c < public/verify.wasm) bytes"
