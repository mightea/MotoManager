#!/usr/bin/env node
// Prints the CSP source list ('sha256-…' tokens) for every inline <script> in
// the built index.html. The SPA build is static, so these hashes are fixed per
// build; the Docker image computes them once and docker-entrypoint.sh puts them
// into the Content-Security-Policy *header*, which lets script-src drop
// 'unsafe-inline' and https: (see SECURITY.md).
//
// Usage: node scripts/csp-hashes.mjs build/client/index.html
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const file = process.argv[2] ?? "build/client/index.html";
const html = readFileSync(file, "utf8");

const hashes = [];
for (const match of html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/g)) {
  const attrs = match[1] ?? "";
  const body = match[2];
  if (/\ssrc\s*=/.test(attrs) || body.length === 0) continue;
  hashes.push(`'sha256-${createHash("sha256").update(body, "utf8").digest("base64")}'`);
}

if (hashes.length === 0) {
  console.error(`csp-hashes: no inline scripts found in ${file}`);
  process.exit(1);
}
process.stdout.write(hashes.join(" "));
