#!/bin/sh
cd "$(dirname "$0")" && npx -y esbuild@0.28.2 src/p2p.js --bundle --format=esm --minify --charset=utf8 --target=es2022 --legal-comments=none --banner:js='/*! P2P - (c) 2026 Weskerty - LaWiskaPY - MIT - https://github.com/weskerty/P2P - Incluye noble y nostr-tools: src/Noble/LICENSE */' --outfile="${1:-1/p2p.js}" --log-level=warning
