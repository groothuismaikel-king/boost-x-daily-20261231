// Boost X Daily 20261231 validator: copies a validated POSTS.json byte-for-byte.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir: string = process.env.MAKEFUN_BOT_DIR || process.cwd();
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || process.cwd();

const inputPath: string = join(inputDir, "POSTS.json");
const outputPath: string = join(outputDir, "POSTS.json");

// Read the raw bytes first so the output can stay byte-identical to the input.
const raw: Buffer = readFileSync(inputPath);

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  throw new Error("POSTS.json is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error("POSTS.json must contain a JSON object");
}

const posts: unknown = (parsed as { posts?: unknown }).posts;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must contain between 1 and 4 posts");
}

const statusPattern: RegExp = /^https:\/\/x\.com\/[A-Za-z0-9_]{1,15}\/status\/\d+$/;
const seen: Set<string> = new Set<string>();

for (const post of posts) {
  if (typeof post !== "string" || !statusPattern.test(post)) {
    throw new Error(`Invalid X status URL: ${String(post)}`);
  }
  if (seen.has(post)) {
    throw new Error(`Duplicate X status URL: ${post}`);
  }
  seen.add(post);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, raw);

console.log(`Validated ${posts.length} X status URL(s); wrote ${outputPath}`);
