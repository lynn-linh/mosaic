# mosaic: MERQ Proxy Edition survey prototype (A/B)

Two presentations of the same questionnaire, built from one codebase and one item bank (`src/data/questions.json`).

| | Variant A: card deck by topic | Variant B: life timeline by life stage |
|---|---|---|
| Order | Places → Work → Food and water → Habits and health (item-bank order) | Growing up → Working life → Over the years → Today |
| Progress | Path with 4 topic stops | Birth-to-today line; a leaf sprouts per answer |
| Cards | Stacked deck; cards toss away | Single card sliding along time; desktop side panel collects your answers so far |
| End screen | Answer cards per topic | Vertical timeline of your answers |

Stage mapping for B lives in `src/flow.ts` (`STAGE_ORDER`) and in each item's `stage` field.

## Run

```bash
npm install
npm run dev          # http://localhost:5173  (?v=b for variant B)
npm run build        # dist/a/index.html and dist/b/index.html, each fully self-contained
```

`landing.html` is a small page linking both; the build on Vercel copies it to `dist/index.html`.

## Deploy (Vercel)

1. Push this repo to GitHub.
2. In Vercel: **Add New → Project → Import** the repo. `vercel.json` sets the build; no other settings needed.
3. Add the two environment variables below under **Settings → Environment Variables**, then redeploy.
4. Share `https://<project>.vercel.app/a/` or `/b/` (not the landing page, which shows both).

## Usage records (Supabase)

Usage only. **No answers are ever sent.** Two records per run, from `src/usage.ts`:

| event | fields |
|---|---|
| `started` | session id (random, per run), version |
| `completed` | session id, version, seconds taken, resumed?, counts answered / Prefer not to say / skipped |

Setup:
1. Create a Supabase project; run `supabase/schema.sql` in the SQL Editor (table, insert-only security, `usage_summary` view).
2. From **Project Settings → API**, copy the URL and anon public key into `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (Vercel env vars; locally `.env.local`, see `.env.example`).
3. Read results with `select * from usage_summary;` in the SQL Editor.

Without those variables nothing is sent, so local testing never adds records. Free Supabase projects pause after about a week of no activity: open the dashboard before a testing round.

## Data on the device

- Answers stay in the browser (`localStorage`, key `merq-proxy-a` / `merq-proxy-b`) and are cleared by **Done**.
- **Download my answers** exports JSON with each item's status (`answered`, `declined` = Prefer not to say, `skipped`), value, tags, `standsInFor`, the variant, and duration in seconds (for the A/B timing comparison).
- Tags and `standsInFor` are never rendered.

## Edit points

- Question wording: `src/data/questions.json`
- Crosswalk (for the paper): `src/data/crosswalk.json`
- Information sheet text: `src/data/infoSheet.json`
- PRD: `docs/PRD.md` (copy of the Obsidian note; the vault copy is the working one)
