// SPDX-License-Identifier: MIT
// Boost X Daily 2026-12-31 entrypoint.
// Reads POSTS.json from MAKEFUN_BOT_DIR (default /bot), validates that it
// holds 1-4 distinct https://x.com/<handle>/status/<id> URLs, then copies
// the file byte-for-byte to MAKEFUN_OUTPUT_DIR (default /output).
// Node 22+, no dependencies: `node main.ts` runs TypeScript directly.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir: string = process.env.MAKEFUN_BOT_DIR || "/bot";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputPath: string = join(botDir, "POSTS.json");
const outputPath: string = join(outputDir, "POSTS.json");

function fail(message: string): never {
  console.error(`boost-x-daily-20261231: ${message}`);
  process.exit(1);
}

let raw: Buffer;
try {
  raw = readFileSync(inputPath);
} catch {
  fail(`cannot read ${inputPath}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail('POSTS.json must be an object like {"posts":[...]}');
}

const posts: unknown = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail("posts must be an array of 1 to 4 URLs");
}

const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string") {
    fail("every post must be a string URL");
  }
  if (seen.has(post)) {
    fail(`duplicate post URL: ${post}`);
  }
  seen.add(post);

  let url: URL;
  try {
    url = new URL(post);
  } catch {
    fail(`not a valid URL: ${post}`);
  }
  if (url.protocol !== "https:" || url.hostname !== "x.com") {
    fail(`post must be an https://x.com URL: ${post}`);
  }
  if (!/^\/[A-Za-z0-9_]+\/status\/[0-9]+\/?$/.test(url.pathname)) {
    fail(`post must look like https://x.com/<handle>/status/<id>: ${post}`);
  }
  if (url.search !== "" || url.hash !== "") {
    fail(`post URL must not carry a query string or fragment: ${post}`);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, raw);
console.log(
  `boost-x-daily-20261231: validated ${posts.length} post(s), copied ${inputPath} -> ${outputPath} (${raw.length} bytes)`,
);
