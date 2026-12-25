# CMS, Database and AI Architecture

## Content layer today
Structured JSON in `src/lib/data/` (articles, civilizations, discoveries,
timeline/events, people, periods, wars, places, sources, glossary, quiz,
today-in-history). Routes, search, knowledge graph, sitemap and admin counts
all derive from these records, so relationships power internal linking.

## Database
`db/schema.sql` is the PostgreSQL schema for every PRD entity: users, authors,
articles, periods, civilizations, events, people, locations, wars, discoveries,
artifacts, sources, claims (with evidence labels), timelines, timeline events,
maps, relationships, categories, tags, media, AI conversations, AI citations,
bookmarks, learning paths, quizzes, newsletter subscribers and audit logs.
Apply it when `DATABASE_URL` is configured. Prisma is not installed; when it
is added, `prisma db pull` generates the client models from this schema.

## Editorial workflow
Research, Source Verification, Draft, Historical Review, Editorial Review,
SEO and Accessibility, Approval, Publication, Fact Checking. The article
status enum in the schema enforces these stages. Admin at `/admin/` shows 24
modules with real counts and is read-only until database and auth exist.

## AI Discovery Engine (RAG)
Today: retrieval over curated records, structured answer (direct answer,
explanation, evidence, citations, confidence label), implemented in
`src/components/tools.tsx` (Assistant) with the provider boundary in
`src/lib/ai-provider.ts`. With `AI_PROVIDER_API_KEY` set server-side, the
provider call is implemented there: retrieve top records, generate synthesis
constrained to those records, return citations from `ai_citations`, log the
conversation. Keys never reach the browser. Rate limiting and audit logging
are schema-ready (audit_logs) and must be enabled with the provider.

## Accounts
Guest-first. Bookmarks, reading lists and progress use local storage now.
Auth provider pending; `users`/`bookmarks` tables are ready for sync.

## Monetisation and analytics architecture
Ad, premium and institutional slots are architectural only; nothing fake is
live. Analytics events to wire with GA4: search, ai_question, compare,
timeline_filter, quiz_complete, bookmark, learning_progress. No fake numbers
are displayed anywhere.
