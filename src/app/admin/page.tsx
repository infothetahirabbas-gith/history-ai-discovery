import type { Metadata } from "next";
import { articles, civilizations, discoveries, glossary, people, timeline, quiz, periods, wars, places, sources, learningPaths } from "@/lib/content";
import { sections, site } from "@/lib/site";
import { allRoutes, indexableRoutes } from "@/lib/routes";

export const metadata: Metadata = { title: "Admin Dashboard", description: "CMS dashboard with real content counts. Database persistence is pending configuration.", robots: { index: false, follow: false } };

export default function Admin() {
  const modules = [
    ["Dashboard", allRoutes().length, "Overview: routes, indexable URLs and content health."],
    ["Articles", articles.length, "Create, edit, schedule and review articles."],
    ["Periods", periods.length, "Period hubs, spans and FAQs."],
    ["Civilizations", civilizations.length, "Civilization profiles and relationships."],
    ["Events", timeline.length, "Dated events with categories and types."],
    ["People", people.length, "Historical figure profiles."],
    ["Wars", wars.length, "Wars and conflicts, objectively framed."],
    ["Places", places.length, "Historic places and approximate coordinates."],
    ["Archaeology", discoveries.length, "Sites, artefacts, manuscripts and methods."],
    ["Discoveries", discoveries.length, "Discovery records with evidence status."],
    ["Sources", sources.length, "Primary source records and provenance."],
    ["Timelines", timeline.length, "Timeline events, filters and eras."],
    ["Maps", places.length, "Map markers and approximate boundaries."],
    ["Media", 0, "Uploads and image metadata. Needs storage configuration."],
    ["Authors", 1, "Editorial team byline. No invented authors."],
    ["Editors / Reviewers", 0, "Historical and editorial review assignments."],
    ["Categories / Tags", sections.length, "Sections, subcategories and topics."],
    ["SEO", indexableRoutes().length, "Indexable URLs, titles, sitemap and robots."],
    ["AI Content Review", 0, "AI answer citations and confidence review. Needs provider key."],
    ["Users", 0, "Accounts and roles. Needs auth configuration."],
    ["Newsletter", 0, "Subscribers and campaigns. Needs provider configuration."],
    ["Analytics", 0, "Privacy-respecting events. Needs GA4 configuration."],
    ["Learning", learningPaths.length, "Paths, modules and quizzes."],
    ["Settings", 1, "Brand config lives in src/lib/site.ts, one file."],
  ] as const;
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="hero-band hero-band-violet"><p className="eyebrow-rule text-xs font-bold uppercase tracking-[0.24em] text-[#E3C888]">CMS</p><h1 className="font-display text-5xl md:text-6xl mt-4">Admin Dashboard</h1><p className="mt-4 text-[#F4EEE1]/85">24 modules, real content counts, editorial workflow. Read-only until database and auth are configured.</p></div>
      <div className="card p-6 mt-8 border-amber-300/40">
        <h2 className="font-semibold text-amber-200">Read-only until configured</h2>
        <p className="text-sm text-[#F4EEE1]/80 mt-2 leading-relaxed">
          This dashboard shows real content counts from the structured content layer. Editing, accounts and
          persistence switch on when DATABASE_URL and admin auth are configured (see db/schema.sql and
          docs/CMS.md). Nothing here pretends to save.
        </p>
      </div>
      <dl className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        {[
          [allRoutes().length, "Total routes"],
          [indexableRoutes().length, "Indexable URLs"],
          [articles.length, "Articles"],
          [discoveries.length, "Discoveries"],
        ].map(([n, label]) => (
          <div key={label} className="card p-5 text-center">
            <dd className="font-display text-3xl text-[#E3C888]">{n}</dd>
            <dt className="text-xs uppercase tracking-wider text-[#F4EEE1]/78 mt-1">{label}</dt>
          </div>
        ))}
      </dl>
      <h2 className="font-display text-3xl mt-12 mb-6">Modules</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {modules.map(([name, count, desc]) => (
          <article key={name} className="card p-5">
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-xl">{name}</h3>
              <span className="chip text-[#E3C888]">{count}</span>
            </div>
            <p className="text-sm text-[#F4EEE1]/82 mt-2">{desc}</p>
          </article>
        ))}
      </div>
      <p className="text-xs text-[#F4EEE1]/78 mt-10">{site.name} admin. Content source: src/lib/data/*.json. Schema: db/schema.sql. Editorial workflow: Research, Source Verification, Draft, Historical Review, Editorial Review, SEO and Accessibility, Approval, Publication, Fact Checking.</p>
    </div>
  );
}
