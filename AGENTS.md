# AGENTS.md: start here (any AI agent, any tool)

This repo is **the Konectr website and guest RSVP pages (Next.js, konectr.app)**. `CLAUDE.md` in this folder has the detail and applies to every agent, not only Claude: read it next.

It shares one live Supabase database with the Konectr app, so a change here can break real members there.

1. **Never** write to the production database, run `supabase db push`, or put SQL migrations in this repo. Schema changes go through `Konectr-App/konectr-mvp` (`docs/DATA_PROTECTION.md`).
2. Before using or changing a table or RPC, check it in `supabase/baseline/schema-baseline.sql` in the app repo (a dump of the live schema) and see who else uses it.
3. Never print or commit secrets. Names of the variables you need: `.env.example`.
4. Work items are GitHub Issues in `Konectr-App/konectr-mvp`, for all repos. Branch → PR → green CI (`web-ci`) → squash merge. Never push to `main`: Vercel deploys it.
5. Ask Dev (the founder) before committing, and before changing any text or screen people see.
6. Say what you verified and what you did not.
7. What the site says must be true in the live app. CI (`promises`) asks for a `Promise checked:` line in the PR body when English copy changes: `scripts/check-promises.mjs`.

```bash
npm ci
npm run lint
npm test
npm run build
```

The whole system in one read (architecture, table names that mislead, how work reaches production): `AGENTS.md` in `Konectr-App/konectr-mvp`.
