#!/usr/bin/env node
// © Konectr 2026. All rights reserved.
// Proprietary and confidential.
//
// Keeps what this site says in step with what the app does.
//   node scripts/check-promises.mjs                       every line in promises.json is still on the site
//   node scripts/check-promises.mjs --base origin/main    also: new wording needs an answer in the PR body
// New or reworded English copy passes when the PR body has the line
//   Promise checked: <what in the live app makes the new words true>
// The script can't judge the answer. It makes sure somebody gave one.
// promises.json is generated from the app repo's list; change it there, not here.

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { copySegments } from './copy-rules.mjs';

const ANSWER = /^[ \t]*(?:[-*][ \t]+)?Promise checked:[ \t]*\S.*$/im;
const CLAIM_FILES = [/^src\/messages\/en\/.*\.json$/, /^src\/app\/\[locale\]\/.*\.tsx?$/, /^src\/lib\/seo\.ts$/, /^public\/llms\.txt$/];
const NOT_CLAIMS = [/\.test\.[cm]?[jt]sx?$/, /^src\/app\/\[locale\]\/blog\//];

/** Letters and digits only, so quotes, dashes, entities and spacing never hide a match. */
export const squash = (text) =>
  text
    .replace(/&[a-z]+;|&#x?[0-9a-f]+;/gi, ' ')
    .replace(/\\(?:u[0-9a-f]{4}|n)/gi, ' ')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');

export const isClaimFile = (path) => CLAIM_FILES.some((re) => re.test(path)) && !NOT_CLAIMS.some((re) => re.test(path));

/** Sentences a visitor reads. Class names and other code strings are left out. */
export function sentences(path, src) {
  return copySegments(path, src)
    .flatMap(([, text]) => (path.endsWith('.txt') ? text.split('\n') : [text]))
    .map((t) => t.replace(/\s+/g, ' ').trim())
    .filter((t) => t.split(' ').length >= 4 && /[A-Z]/.test(t) && !/(^|\s)(flex|grid|absolute|relative|(?:p|m|text|bg|w|h)[xytblr]?-\S+)(\s|$)/.test(t));
}

export function missingPromises(promises, siteText) {
  const site = squash(siteText);
  return promises.flatMap((p) => p.texts.filter((t) => !site.includes(squash(t))).map((text) => ({ id: p.id, text })));
}

/** Sentences in `after` that were nowhere in `before`. Both are [path, source] lists. */
export function newSentences(before, after) {
  const old = new Set(before.flatMap(([p, s]) => sentences(p, s)).map(squash));
  return after.flatMap(([p, s]) => sentences(p, s).filter((t) => !old.has(squash(t))).map((text) => ({ path: p, text })));
}

export const hasAnswer = (body) => ANSWER.test(body ?? '');

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const filesAt = (ref) =>
  git('ls-tree', '-r', '-z', '--name-only', ref, 'src', 'public')
    .split('\0')
    .filter(isClaimFile)
    .map((path) => [path, git('show', `${ref}:${path}`)]);

function main() {
  const at = process.argv.indexOf('--base');
  const now = filesAt('HEAD');
  const { promises } = JSON.parse(readFileSync(new URL('./promises.json', import.meta.url), 'utf8'));
  let failed = false;

  const missing = missingPromises(promises, now.map(([, s]) => s).join('\n'));
  if (missing.length) {
    failed = true;
    for (const m of missing) console.error(`✗ ${m.id}: "${m.text}" is no longer on the site`);
    console.error('\nUpdate the promise in the app repo, then regenerate scripts/promises.json from it.\n');
  }

  if (at !== -1) {
    const base = git('merge-base', process.argv[at + 1], 'HEAD').trim();
    const added = newSentences(filesAt(base), now);
    for (const a of added) console.log(`new  ${a.path}: "${a.text.slice(0, 160)}"`);
    if (added.length && !hasAnswer(process.env.PR_BODY)) {
      failed = true;
      console.error(
        '\n✗ This changes what the site says. Check it against the live app, then add to the PR body:\n' +
          '  Promise checked: <what in the live app makes the new words true, or "no product claim">',
      );
    }
  }
  if (failed) process.exit(1);
  console.log(`check:promises: ${promises.length} promises are on the site.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
