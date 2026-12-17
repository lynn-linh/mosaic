# Archive: Version A (card deck by topic)

Version A was retired on 2026-12-16. The live site now serves only Version B (life timeline) at `/`; old `/a/` links redirect there.

- `version-a/index.html`: a complete, self-contained copy of Version A. Open it in any browser; it needs no server. It sends no usage records.
- `landing.html`: the old page that linked to both versions.

The source is still in the app (`src/variants/CardDeck.tsx`), so A can be rebuilt with `npm run build:a` (output in `dist/a/`) or run with `npm run dev:a`.
