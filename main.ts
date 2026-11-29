// Boost-X entry for make.fun (Node 22, standard library only).
//
// The entry itself is the X posts: up to 4 posts of our own on X, each one a
// quote of a different post of @makefunai, posted from one public account.
// This program does the only job the grader asks of it: it reads POSTS.json
// from the repository, checks that it names between 1 and 4 post addresses,
// and copies it byte for byte into /output/POSTS.json. Nothing it writes is
// scored; the house reads POSTS.json from the repository and the posts from X.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(BOT_DIR, "POSTS.json");
const parsed = JSON.parse(readFileSync(source, "utf8"));
const posts = parsed.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json must name between 1 and 4 posts");
  process.exit(1);
}
for (const url of posts) {
  if (typeof url !== "string" || !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/\d+/.test(url)) {
    console.error(`not a post address: ${url}`);
    process.exit(1);
  }
}
// One address per post: the house reads a repeated address once, so refuse
// duplicates here instead of silently handing in a shorter list.
const ids = posts.map((u) => u.match(/status\/(\d+)/)[1]);
if (new Set(ids).size !== ids.length) {
  console.error("POSTS.json names the same post twice");
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, join(OUTPUT_DIR, "POSTS.json"));
console.log(`copied ${posts.length} post address(es) to ${OUTPUT_DIR}/POSTS.json`);
