// makefun-x-reposts-02 entry (Node 22, standard library only).
//
// The entry is the posts themselves: ten posts on X from the public account
// @Surabos19, each one a quote of (or a direct reply to) a different post of
// make.fun's pool on @makefunai, each carrying make.fun and the play code
// makefun-snorkel-bronze-lunar in its own words. POSTS.json at this
// repository's root names their addresses, and the house reads each post's
// reposts, quotes and likes from X to score the entry.
//
// All this program does is hand that list to the grader: it reads POSTS.json
// from the repository, checks it is a well-formed list of post addresses,
// and writes it unchanged to /output/POSTS.json, where the gate reads it.
// Nothing this program writes about the posts is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const POSTS_FILE = "POSTS.json";
const MAX_POSTS = 15;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function readPostsList(): string {
  const sourcePath = join(BOT_DIR, POSTS_FILE);
  let raw: string;
  try {
    raw = readFileSync(sourcePath, "utf8");
  } catch (err) {
    fail(`could not read ${sourcePath}: ${(err as Error).message}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw!);
  } catch (err) {
    fail(`${POSTS_FILE} is not valid JSON: ${(err as Error).message}`);
  }

  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail(`${POSTS_FILE} must be an object with a "posts" array`);
  }
  if (posts.length === 0 || posts.length > MAX_POSTS) {
    fail(`${POSTS_FILE} must name between 1 and ${MAX_POSTS} posts, found ${posts.length}`);
  }
  for (const entry of posts) {
    if (typeof entry !== "string" || !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(entry)) {
      fail(`${POSTS_FILE} holds an entry that is not a post address: ${String(entry)}`);
    }
  }

  return raw!;
}

const list = readPostsList();
mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  writeFileSync(join(OUTPUT_DIR, POSTS_FILE), list, "utf8");
} catch (err) {
  fail(`could not write ${join(OUTPUT_DIR, POSTS_FILE)}: ${(err as Error).message}`);
}
console.log(`wrote ${list.length} bytes to ${join(OUTPUT_DIR, POSTS_FILE)}`);
