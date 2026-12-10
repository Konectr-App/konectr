// © Konectr 2026. All rights reserved.
// konectr-mvp#1034: "Open in the app" was hidden on Android until the Play
// launch and stayed hidden after it, so a link that landed in an Android
// browser had no way into the app. The platform is only known after mount,
// which this suite (node, static markup) can't reach, so the source is checked.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';

const page = readFileSync(join(__dirname, '..', 'ActivityRsvpPage.tsx'), 'utf8');

describe('"Open in the app" on the plan page', () => {
  it('shows on every platform, before and after an RSVP', () => {
    expect(page).toContain('openInAppHref={deepLink}');
    expect(page).toMatch(/\n\s*<OpenInApp deepLink=\{deepLink\} \/>\n/);
  });

  it('opens the plan, not just the app', () => {
    expect(page).toContain('const deepLink = `konectr://activity/${shareCode}`;');
  });
});
