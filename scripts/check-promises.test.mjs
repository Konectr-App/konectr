// © Konectr 2026. All rights reserved.
// Proprietary and confidential.

import { describe, expect, it } from 'vitest';
import { hasAnswer, isClaimFile, missingPromises, newSentences } from './check-promises.mjs';

const faq = 'src/app/[locale]/faq/faq-data.ts';

describe('check:promises', () => {
  it('finds a promise whatever the quotes and dashes', () => {
    expect(missingPromises([{ id: 'a', texts: ["It's open – 48 hours"] }], 'x It’s open - 48 hours y')).toEqual([]);
  });

  it('reports a promise that was reworded', () => {
    expect(missingPromises([{ id: 'a', texts: ['open for 48 hours'] }], 'open for 24 hours')).toHaveLength(1);
  });

  it('lists reworded copy, and not copy that only moved', () => {
    const before = [[faq, `const a = "Groups are up to 5 people.";`]];
    expect(newSentences(before, [[faq, `const a = "Groups are up to 9 people.";`]])).toHaveLength(1);
    expect(newSentences(before, [['src/lib/seo.ts', `const b = "Groups are up to 5 people.";`]])).toEqual([]);
  });

  it('ignores class names', () => {
    expect(newSentences([], [[faq, `const c = "flex px-4 text-Graphite items-center gap-2";`]])).toEqual([]);
  });

  it('checks English copy, not other languages, the blog or tests', () => {
    expect(isClaimFile('src/messages/en/home.json')).toBe(true);
    expect(isClaimFile('src/messages/ms/home.json')).toBe(false);
    expect(isClaimFile('src/app/[locale]/blog/page.tsx')).toBe(false);
    expect(isClaimFile('src/app/[locale]/faq/faq.test.ts')).toBe(false);
  });

  it('needs a real answer', () => {
    expect(hasAnswer('text\nPromise checked: group size is 5 in the app')).toBe(true);
    expect(hasAnswer('Promise checked:')).toBe(false);
    expect(hasAnswer(undefined)).toBe(false);
  });
});
