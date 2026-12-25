# History / AI Discovery

Working name. Final brand and domain pending from the owner; rename in
`src/lib/site.ts` only.

Headline: Discover the Past. Understand the Present. Explore What Comes Next.
Positioning: Your Gateway to the Entire Story of Human History.

A digital museum, premium publication, interactive atlas, research library and
AI knowledge engine. Next.js + TypeScript + Tailwind, structured content in
`src/lib/data/*.json`, PostgreSQL schema in `db/schema.sql`.

## Run

```bash
npm install
npm run dev     # local development
npm run build   # production build
npm run qa      # QA over build output: titles, links, em dash, alt, h1
```

## Honest integration states

- AI Discovery: structured retrieval over curated records with citations until
  `AI_PROVIDER_API_KEY` is configured. RAG architecture in `docs/CMS.md`.
- CMS/admin: read-only with real counts until `DATABASE_URL` and auth exist.
- Newsletter, analytics, accounts: labelled pending, never faked.
- Bookmarks, reading lists and learning progress: browser local storage.

See `DEVELOPMENT_STATUS.md` for phases, acceptance checklist and limitations.
