# QA Report

Method: production build, then `node scripts/qa.mjs` over prerendered HTML
(titles, internal links, em dash, image alt, single H1), plus data counts.

Results at first release build:
- HTML pages: 338
- Unique titles: 337 (only duplicate is the 404 page sharing the home title)
- Sitemap URLs: 335
- Broken internal links: 0 after fixing the 404 page timeline link
- Em dash character count: 0
- Images missing alt: 0
- Pages with other than one H1: 0
- Content: 26 articles, 16 civilizations, 16 discoveries, 42 events,
  8 periods, 12 people, 12 wars, 14 places, 14 sources, 48 glossary terms,
  15 quiz questions, 36 today-in-history records

Live verification: design overhaul redeployed to production at
https://history-ai-discovery.vercel.app/ (deployment protection OFF) and
plain-URL verified: 338 pages, 44/44 sampled live routes HTTP 200, em dash 0,
broken internal links 0, images missing alt 0. Code published to GitHub repo
infothetahirabbas-gith/history-ai-discovery on main (60 source files:
52 text files in the snapshot push plus 8 binary public assets uploaded
earlier, commit ed5dbd2).
