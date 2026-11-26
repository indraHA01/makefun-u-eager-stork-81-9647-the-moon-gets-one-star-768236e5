// The Moon Gets One Star — entry (Node 22, standard library only).
//
// The program writes one text to /output/entry.txt: a one-star review of
// the Moon, 120 characters at most. The review is fixed in this file — the
// program's job is to deliver it byte for byte, every run, so the two runs
// the grader makes always write identical output.
//
// The line: a real-review grievance aimed at the Moon itself, not at a trip
// or a person — it ghosts us for a week every month (the new moon), then
// comes back full of itself (the full moon) like nothing happened. No
// craters, no cheese, no "too bright": a complaint only the Moon can earn.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The review, exactly as submitted. 97 characters, inside the 1–120 gate.
const REVIEW =
  'One star. Ghosts me for a week every month, then comes back full of itself like nothing happened.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate the sealed scorer applies: UTF-8 text, 1 to 120 characters, not
// only whitespace. Refuse to write anything that would fail it, so a bad
// edit can never ship an invalid entry.
const chars = [...REVIEW];
if (chars.length < 1 || chars.length > 120 || REVIEW.trim().length === 0) {
  throw new Error(`review is ${chars.length} characters, outside the 1-120 gate`);
}

// Make sure the output directory exists (the grader's /output does, but a
// fresh local run may not have it yet), then write the review as UTF-8.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), REVIEW, 'utf8');
