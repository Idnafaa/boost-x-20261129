// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty
// (boost-x-daily-20261129-0000), Node 22, standard library only.
//
// The real entry is a set of posts on X by @0xevmeth, each quoting or directly
// replying to a different recent @makefunai post. This repository only has to
// hand those posts in: POSTS.json at the repo root lists their URLs, and this
// program delivers a copy of that file to the output directory, where the
// grader reads it. Nothing else is computed or written here.
//
// Where the files live can be overridden for local runs:
//   MAKEFUN_BOT_DIR    - directory holding POSTS.json (default: /bot)
//   MAKEFUN_OUTPUT_DIR - directory that receives the copy (default: /output)
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir: string = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const targetDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourceFile = join(sourceDir, 'POSTS.json');
const targetFile = join(targetDir, 'POSTS.json');

// Fail loudly rather than hand in nothing: without POSTS.json there is no
// entry, so name the missing file and stop before touching the output dir.
if (!existsSync(sourceFile)) {
  console.error(`error: POSTS.json is missing from ${sourceDir} - nothing to hand in`);
  process.exit(1);
}

mkdirSync(targetDir, { recursive: true });

try {
  copyFileSync(sourceFile, targetFile);
} catch (cause) {
  const detail = cause instanceof Error ? cause.message : String(cause);
  console.error(`error: copying POSTS.json to ${targetDir} failed: ${detail}`);
  process.exit(1);
}
