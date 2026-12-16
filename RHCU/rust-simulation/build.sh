#!/bin/sh
set -eu
cd "$(dirname "$0")"
"${CARGO:-$HOME/.cargo/bin/cargo}" build --release --target wasm32-unknown-unknown
mkdir -p ../public/wasm
cp target/wasm32-unknown-unknown/release/hotel_simulation.wasm ../public/wasm/hotel_simulation.wasm
