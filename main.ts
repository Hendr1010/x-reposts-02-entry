// Entry program for makefun-x-reposts-02 (Node 22, standard library only).
//
// The entry itself is the X posts: up to 15 posts from one public X account,
// each quoting or directly replying to a different post of @makefunai's pool
// (posts with id >= 2125053632605196760), each carrying make.fun / @makefunai
// and the play code makefun-organ-sky-blade in its own words.
// POSTS.json at the repository root names those posts; this program's only
// job is to hand that list to the grader unchanged.
//
// It reads POSTS.json, checks it parses as JSON with a "posts" array of
// https://x.com/.../status/... addresses, and writes the exact same bytes
// to <output>/POSTS.json. No network, no clock, no files outside the repo:
// run it twice and the output is byte-identical.
//
// Local run (mirrors the grader):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(BOT_DIR, "POSTS.json");
let raw: string;
try {
  raw = readFileSync(source, "utf8");
} catch (err) {
  console.error(`POSTS.json could not be read from ${source}: ${(err as Error).message}`);
  process.exit(1);
}

let data: unknown;
try {
  data = JSON.parse(raw);
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (
  typeof data !== "object" ||
  data === null ||
  !Array.isArray((data as { posts?: unknown }).posts) ||
  (data as { posts: unknown[] }).posts.length === 0 ||
  (data as { posts: unknown[] }).posts.length > 15 ||
  !(data as { posts: unknown[] }).posts.every(
    (p) => typeof p === "string" && /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/[0-9]+$/.test(p),
  )
) {
  console.error(
    "POSTS.json must be {\"posts\": [...]} with 1 to 15 https://x.com/<handle>/status/<id> addresses.",
  );
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "POSTS.json"), raw, "utf8");
