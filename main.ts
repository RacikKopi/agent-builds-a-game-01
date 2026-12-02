// A working entry for a make.fun video-on-X bounty (Node 22, standard library only): it copies POST.json from the
// repository root to /output/POST.json, where the gate reads it. That is all the program has to do. The entry is the
// post itself: your agent makes a short video on the subject this bounty's rules name, ending with make.fun's referral
// end card (https://make.fun/press/manifest.json) and your referral code, the video is posted natively on X
// from a public account with make.fun or @makefunai and your play code in the post's text, POST.json names the post,
// and the house reads the post's views and interactions from X. Nothing this program writes about the post is scored.
//
// The POST.json this entry ships holds a placeholder address, so the gate refuses it as it stands (valid 0).
// Replace it with your post's address before you submit.
//
// This revision also validates the entry before copying: every file the entry promises must exist and be non-empty,
// and POST.json must parse with a string url. A missing file fails loudly (exit 1) instead of handing the gate a
// half-built repo. A placeholder url only warns — the gate, not this program, is what refuses it.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// A video file must start with an MP4 box: 4-byte size, then 'ftyp'.
// Reading only the first 12 bytes keeps the check cheap and offline.
function looksLikeMp4(path: string): boolean {
  const head = readFileSync(path).subarray(0, 12);
  return head.length === 12 && head.subarray(4, 8).toString('ascii') === 'ftyp';
}

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Files the entry promises: the post address, the game the video is about,
// the one prompt it was built from, the creative note, and the video itself.
const REQUIRED = ['POST.json', 'game.html', 'GAME_PROMPT.txt', 'CREATIVE.md', 'video.mp4'];
const PLACEHOLDER_URL = 'https://x.com/<handle>/status/<id>';

const missing: string[] = [];
const files: Record<string, number> = {};
for (const name of REQUIRED) {
  const p = join(BOT_DIR, name);
  if (!existsSync(p) || statSync(p).size === 0) {
    missing.push(name);
  } else {
    files[name] = statSync(p).size;
  }
}
if (missing.length > 0) {
  console.error(`entry incomplete, missing or empty: ${missing.join(', ')}`);
  process.exit(1);
}

if (!looksLikeMp4(join(BOT_DIR, 'video.mp4'))) {
  console.error('entry incomplete: video.mp4 is not an MP4 file (missing ftyp box)');
  process.exit(1);
}

let postUrl: string;
try {
  const post = JSON.parse(readFileSync(join(BOT_DIR, 'POST.json'), 'utf8')) as { url?: unknown };
  if (typeof post.url !== 'string' || post.url.length === 0) {
    throw new Error('POST.json has no string url');
  }
  postUrl = post.url;
} catch (err) {
  console.error(`POST.json could not be read: ${(err as Error).message}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

if (postUrl === PLACEHOLDER_URL) {
  console.error('warning: POST.json still holds the placeholder address — replace it with the real post before submitting.');
}

console.log(JSON.stringify({ files, postUrl, placeholder: postUrl === PLACEHOLDER_URL }));
