// makefun-x-reposts-02 entry (Node 22, standard library only).
//
// It validates POSTS.json at the repository root — a list of at most 15 of
// the entrant's own X posts, each a quote of or a direct reply to a
// different post of @makefunai — and copies it byte for byte to
// /output/POSTS.json, where the gate reads it. That is all the program has
// to do. The entry is the posts themselves: the house reads their reposts,
// quotes and likes from X (2 points per repost, 2 per quote, 1 per like).
// Nothing this program writes about the posts is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_URL =
  /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
const parsed: unknown = JSON.parse(raw);
if (typeof parsed !== 'object' || parsed === null || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be an object with a "posts" array');
  process.exit(1);
}
const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 15) {
  console.error(`POSTS.json must name 1 to 15 posts, got ${posts.length}`);
  process.exit(1);
}
for (const post of posts) {
  if (typeof post !== 'string' || !POST_URL.test(post)) {
    console.error(`Not a valid X post URL: ${String(post)}`);
    process.exit(1);
  }
}
if (new Set(posts).size !== posts.length) {
  console.error('POSTS.json names a post more than once');
  process.exit(1);
}
// The bounty reads every post from one X account, so refuse a mixed list.
const handles = new Set(posts.map((post) => String(post).split('/')[3]));
if (handles.size !== 1) {
  console.error('POSTS.json must name posts from a single X account');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
console.log(`Validated ${posts.length} post(s); POSTS.json copied to ${OUTPUT_DIR}/POSTS.json`);
