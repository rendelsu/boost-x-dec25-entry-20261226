// Boost X entry for make.fun bounty boost-x-daily-20261225-2000.
// The entry itself is four quote posts on X (listed in POSTS.json), each quoting a
// different make.fun pool post, all from one public account, each pool post liked
// from that same account. This program only copies POSTS.json from the repository
// root to the output directory and exits 0, which is all the harness asks of it.
// Outside the grader container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output.

import { chmodSync, copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

process.umask(0o022);

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Sanity-check the hand-in list before copying: it must parse and name 1-4 posts.
const listed = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8'));
if (!Array.isArray(listed.posts) || listed.posts.length < 1 || listed.posts.length > 4) {
  console.error('POSTS.json must list between 1 and 4 posts');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
const target = join(OUTPUT_DIR, 'POSTS.json');
copyFileSync(join(BOT_DIR, 'POSTS.json'), target);
chmodSync(target, 0o644);
