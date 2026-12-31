import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { sections, sectionBySlug, corePages, site } from "@/lib/site";
import {
  articles, civilizations, discoveries, glossary, mysteries, people, periods, places,
  quiz, sources, timeline, todayEntries, topics, wars, learningPaths,
  articleBySlug, civilizationBySlug, discoveryBySlug, eventCategory, eventType,
  glossaryBySlug, mysteryLabel, pathBySlug, periodBySlug, periodForYear, personBySlug,
  placeBySlug, sourceBySlug, timelineBySlug, warBySlug,
} from "@/lib/content";
import { allRoutes } from "@/lib/routes";
import { searchItems } from "@/lib/search-index";
import { buildGraph } from "@/lib/graph";
import {
  ArticleCard, Breadcrumbs, CivilizationCard, DiscoveryCard, EvidenceBadge, FaqBlock,
  PersonCard, PlaceCard, SectionHead, SourceCard, TimelineRow, WarCard, categoryLabel,
} from "@/components/ui";
import {
  Assistant, BookmarkButton, CompareTool, DateConverter, DiscoveryExplorer, EraFinder,
  GlossarySearch, KnowledgeGraph, LearningProgress, MapExplorer, Quiz, SavedList,
  SourceExplorer, TimelineExplorer, TodayInHistory,
} from "@/components/tools";

export function generateStaticParams() {
  return allRoutes()
    .filter((r) => r.path !== "/" && r.path !== "/search/" && r.path !== "/admin/")
    .map((r) => ({ slug: r.path.replace(/^\/|\/$/g, "").split("/") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const path = `/${slug.join("/")}/`;
  const route = allRoutes().find((r) => r.path === path);
  if (!route) return {};
  const art = slug[0] === "articles" && slug.length === 2 ? articleBySlug(slug[1]) : undefined;
  const ogImg = art?.thumbnail?.src || "/og-image.png";
  return {
    title: route.title, description: route.desc, alternates: { canonical: path },
    openGraph: { title: route.title, description: route.desc, url: `${site.url}${path}`, siteName: site.name, type: route.type === "article" ? "article" : "website", images: [{ url: ogImg, width: 1200, height: 630, alt: art?.thumbnail?.alt || `${site.name}: ${site.headline}` }] },
    twitter: { card: "summary_large_image", title: route.title, description: route.desc, images: [ogImg] },
    robots: route.index ? { index: true, follow: true } : { index: false, follow: true },
  };
}

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
const wrap = "mx-auto max-w-[90rem] px-4 py-12";
const narrow = "mx-auto max-w-4xl px-4 py-12";
const heroVariant = (key: string) =>
  ["discoveries", "archaeology", "places", "mysteries"].includes(key) ? " hero-band-teal" :
  ["wars", "revolutions"].includes(key) ? " hero-band-rust" :
  ["ai-discovery", "compare"].includes(key) ? " hero-band-violet" :
  ["learning", "people"].includes(key) ? " hero-band-leaf" :
  ["research-library", "primary-sources", "glossary", "resources"].includes(key) ? " hero-band-light" : "";
const hero = (kicker: string, title: string, desc: string, key = "") => (
  <div className={`hero-band${heroVariant(key)}`}>
    <p className="eyebrow-rule text-xs font-bold uppercase tracking-[0.24em] text-[#E3C888]">{kicker}</p>
    <h1 className="font-display text-5xl md:text-7xl leading-[1.04] mt-4">{title}</h1>
    <p className="mt-5 max-w-3xl text-lg text-[#F4EEE1]/85 leading-relaxed">{desc}</p>
  </div>
);
const facts = (rows: [string, string][]) => (
  <dl className="card p-6 grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
    {rows.map(([k, v]) => (
      <div key={k} className="flex justify-between gap-4 border-b border-white/8 pb-2">
        <dt className="text-[#F4EEE1]/78">{k}</dt><dd className="font-medium text-right">{v}</dd>
      </div>
    ))}
  </dl>
);

export default async function SlugPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const [a, b] = slug;

  if (a === "today-in-history" && slug.length === 1) return (
    <div className={wrap}>
      <Breadcrumbs items={[{ label: "Today in History" }]} />
      {hero("Today in History", "On this date, across the centuries", `${todayEntries.length} dated records of events, births, deaths and discoveries. Browse any date; gaps in our records are admitted, not filled with invention.`)}
      <div className="mt-10"><TodayInHistory entries={todayEntries} /></div>
    </div>
  );

  if (a === "articles" && slug.length === 1) return (
    <div className={wrap}>
      <Breadcrumbs items={[{ label: "Historical Stories" }]} />
      {hero("Historical Stories", `All ${articles.length} articles`, "Narrative history with key facts, chronology, interpretations, FAQs and references to related records.")}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 mt-12">
        {articles.map((x) => <ArticleCard key={x.slug} a={x} />)}
      </div>
    </div>
  );

  if (slug.length === 1) {
    const core = corePages.find((p) => p.slug === a);
    if (core) return (
      <div className={narrow}>
        <Breadcrumbs items={[{ label: core.title }]} />
        <div className="hero-band hero-band-light"><p className="eyebrow-rule text-xs font-bold uppercase tracking-[0.24em] text-[#9A7F45]">History / AI Discovery</p><h1 className="font-display text-5xl md:text-6xl mt-4">{core.title}</h1><p className="mt-4">{core.desc}</p></div>
        <div className="prose-hist mt-8">{core.body.map((p, i) => <p key={i}>{p}</p>)}</div>
        {core.slug === "saved" && <div className="mt-10"><SavedList /></div>}
        <p className="text-xs text-[#F4EEE1]/78 mt-10">Last updated: {site.lastUpdated} | Editorial team, {site.name}. No invented authors or credentials.</p>
      </div>
    );
  }

  // Article template
  if (a === "articles" && slug.length === 2) {
    const art = articleBySlug(b);
    if (!art) notFound();
    const cat = categoryLabel[art.category] || { name: art.category, href: "/articles/" };
    const related = articles.filter((x) => x.category === art.category && x.slug !== art.slug).slice(0, 3);
    const usedIds = new Map<string, number>([["questions-answered", 1], ["sources-and-further-reading", 1]]);
    const headingId = (heading: string) => {
      const base = heading.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";
      const seen = usedIds.get(base) || 0;
      usedIds.set(base, seen + 1);
      return seen === 0 ? base : `${base}-${seen + 1}`;
    };
    const sectionIds = art.sections.map((s) => headingId(s.heading));
    return (
      <div className={narrow}>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: art.title, description: art.dek, author: { "@type": "Organization", name: site.name }, publisher: { "@type": "Organization", name: site.name }, mainEntityOfPage: `${site.url}/articles/${art.slug}/`, ...(art.datePublished ? { datePublished: art.datePublished } : {}), ...(art.thumbnail ? { image: `${site.url}${art.thumbnail.src}` } : {}) }} />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` }, { "@type": "ListItem", position: 2, name: cat.name, item: `${site.url}${cat.href}` }, { "@type": "ListItem", position: 3, name: art.title, item: `${site.url}/articles/${art.slug}/` }] }} />
        {art.faqs.length > 0 && <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: art.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />}
        <Breadcrumbs items={[{ label: cat.name, href: cat.href }, { label: art.title }]} />
        <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-wider text-[#E3C888]">
          <span>{cat.name}</span><span aria-hidden="true">|</span><span>{art.era}</span>
          <span aria-hidden="true">|</span><span>{art.region}</span><span aria-hidden="true">|</span><span>{art.readMins} min read</span>
        </div>
        <h1 className="font-display text-4xl md:text-5xl leading-tight mt-4">{art.title}</h1>
        <p className="mt-5 text-lg text-[#F4EEE1]/85 leading-relaxed">{art.dek}</p>
        {art.thumbnail && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={art.thumbnail.src} alt={art.thumbnail.alt} width={1200} height={630} fetchPriority="high" className="mt-7 w-full h-auto rounded-xl border border-[#C6A15B]/35" />
        )}
        <div className="flex flex-wrap items-center gap-3 mt-6">
          <BookmarkButton href={`/articles/${art.slug}/`} title={art.title} type="Article" />
          <span className="text-xs text-[#F4EEE1]/78">Editorial team | Last updated {site.lastUpdated}</span>
        </div>
        <div className="mt-8">{facts([["Era", art.era], ["Region", art.region], ["Section", cat.name], ["Reading time", `${art.readMins} minutes`]])}</div>
        <nav aria-label="Table of Contents" className="card mt-6 toc-box">
          <details className="toc-details">
            <summary className="toc-summary" aria-label="Toggle Table of Contents">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B]">Table of Contents</span>
              <span className="toc-arrow" aria-hidden="true">&#9662;</span>
            </summary>
            <ol className="toc-list mt-3 grid gap-1.5 text-sm list-decimal list-inside">
              {art.sections.map((s, i) => (
                <li key={sectionIds[i]}><a className="toc-link" href={`#${sectionIds[i]}`}>{s.heading}</a></li>
              ))}
              <li><a className="toc-link" href="#questions-answered">Questions, answered</a></li>
              <li><a className="toc-link" href="#sources-and-further-reading">Further reading</a></li>
            </ol>
          </details>
        </nav>
        <div className="card p-6 mt-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B]">Key facts</h2>
          <ul className="mt-3 grid gap-2 text-sm text-[#F4EEE1]/90">
            {art.keyTakeaways.map((k) => <li key={k} className="flex gap-2"><span className="text-[#C6A15B]" aria-hidden="true">◆</span>{k}</li>)}
          </ul>
        </div>
        <div className="prose-hist mt-4">
          {art.sections.map((s, i) => (
            <section key={sectionIds[i]}><h2 id={sectionIds[i]} className="toc-target">{s.heading}</h2>{s.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
              {s.table && (
                <figure className="my-6">
                  <div style={{ overflowX: "auto" }}>
                    <table className="w-full text-sm" style={{ borderCollapse: "collapse", minWidth: 520 }}>
                      <caption className="text-left font-display font-bold pb-3">{s.table.caption}</caption>
                      <thead><tr>{s.table.headers.map((h) => <th key={h} scope="col" className="text-left p-3" style={{ borderBottom: "2px solid #C6A15B" }}>{h}</th>)}</tr></thead>
                      <tbody>{s.table.rows.map((row, ri) => <tr key={ri}>{row.map((cell, ci) => ci === 0 ? <th key={ci} scope="row" className="text-left p-3 align-top" style={{ borderBottom: "1px solid rgba(198,161,91,.35)" }}>{cell}</th> : <td key={ci} className="p-3 align-top" style={{ borderBottom: "1px solid rgba(198,161,91,.35)" }}>{cell}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                  {s.table.note && <figcaption className="text-sm mt-3 text-[#F4EEE1]/78">{s.table.note}</figcaption>}
                </figure>
              )}
            </section>
          ))}
        </div>
        <h2 id="questions-answered" className="font-display text-3xl mt-12 mb-5 toc-target">Questions, answered</h2>
        <FaqBlock faqs={art.faqs} />
        <div id="sources-and-further-reading" className="card p-6 mt-8 toc-target">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B]">Sources and further reading</h2>
          {art.sources && art.sources.length > 0 ? (
            <ul className="mt-3 grid gap-2 text-sm">
              {art.sources.map((src) => (
                <li key={src.url}><a className="underline hover:text-[#E3C888]" href={src.url} target="_blank" rel="noopener noreferrer">{src.label}</a></li>
              ))}
            </ul>
          ) : null}
          <p className="text-xs text-[#F4EEE1]/78 mt-3">
            This article summarises the settled scholarly consensus on its topic. Primary source
            records are catalogued in the <Link className="underline" href="/research-library/">Research Library</Link>;
            disputed points are hedged in the text. No citations are invented.
          </p>
        </div>
        {related.length > 0 && (
          <section className="mt-14">
            <SectionHead kicker="Further reading" title={`More in ${cat.name}`} />
            <div className="grid gap-5 md:grid-cols-3">{related.map((r) => <ArticleCard key={r.slug} a={r} />)}</div>
          </section>
        )}
      </div>
    );
  }

  // Period template
  if (a === "periods" && slug.length === 2 && periodBySlug(b)) {
    const p = periodBySlug(b)!;
    const civs = civilizations.filter((c) => c.startYear <= p.endYear && c.endYear >= p.startYear);
    const evts = timeline.filter((t) => t.year >= p.startYear && t.year <= p.endYear);
    const idx = periods.findIndex((x) => x.slug === p.slug);
    return (
      <div className={wrap}>
        <Breadcrumbs items={[{ label: "Periods", href: "/periods/" }, { label: p.name }]} />
        {hero("Period", `${p.name}`, p.overview)}
        <p className="mt-3 text-[#E3C888] font-mono2">{p.span}</p>
        <div className="grid md:grid-cols-3 gap-5 mt-10">
          {[["Geography", p.geography], ["Culture", p.culture], ["Science and technology", p.scienceTech]].map(([h, t]) => (
            <article key={h} className="card p-6"><h2 className="font-display text-xl">{h}</h2><p className="text-sm text-[#F4EEE1]/82 mt-2 leading-relaxed">{t}</p></article>
          ))}
        </div>
        {civs.length > 0 && <section className="mt-14"><SectionHead kicker="Civilizations" title={`Active in the ${p.name}`} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{civs.slice(0, 6).map((c) => <CivilizationCard key={c.slug} c={c} />)}</div></section>}
        {evts.length > 0 && <section className="mt-14"><SectionHead kicker="Timeline" title="Key events of the period" />
          <ol className="relative border-l border-[#C6A15B]/30 ml-2">{evts.map((t) => <TimelineRow key={t.slug} t={t} />)}</ol></section>}
        <section className="mt-14"><SectionHead kicker="Questions" title={`${p.name} FAQs`} /><FaqBlock faqs={p.faqs} /></section>
        <div className="flex flex-wrap gap-3 mt-12">
          {periods[idx - 1] && <Link className="btn-ghost" href={`/periods/${periods[idx - 1].slug}/`}>Previous: {periods[idx - 1].name}</Link>}
          {periods[idx + 1] && <Link className="btn-ghost" href={`/periods/${periods[idx + 1].slug}/`}>Next: {periods[idx + 1].name}</Link>}
          <Link className="btn-gold" href="/ai-discovery/ask/">Ask AI about this period</Link>
        </div>
      </div>
    );
  }

  // Civilization template
  if (a === "civilizations" && slug.length === 2 && civilizationBySlug(b)) {
    const c = civilizationBySlug(b)!;
    const period = periodForYear(Math.max(c.startYear, -10000));
    const evts = timeline.filter((t) => t.year >= c.startYear && t.year <= c.endYear).slice(0, 6);
    const relPlaces = places.filter((p) => p.relatedCivilization === c.slug);
    return (
      <div className={narrow}>
        <Breadcrumbs items={[{ label: "Civilizations", href: "/civilizations/" }, { label: c.name }]} />
        <div className="text-xs uppercase tracking-wider text-[#E3C888] font-mono2">{c.region} | {c.period}</div>
        <h1 className="font-display text-4xl md:text-5xl mt-3">{c.name}</h1>
        <div className="flex flex-wrap gap-3 mt-5"><BookmarkButton href={`/civilizations/${c.slug}/`} title={c.name} type="Civilization" />
          <Link href="/compare/" className="btn-ghost text-sm">Compare civilizations</Link></div>
        <div className="prose-hist mt-6"><p>{c.summary}</p></div>
        <div className="mt-6">{facts([["Region", c.region], ["Period", c.period], ["Era", period ? period.name : "Multiple periods"], ["Key sites", c.keySites.join(", ")]])}</div>
        <div className="grid md:grid-cols-2 gap-5 mt-6">
          <div className="card p-6"><h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B]">Known for: government, belief, culture</h2>
            <ul className="mt-3 grid gap-2 text-sm">{c.knownFor.map((k) => <li key={k}>{k}</li>)}</ul>
            <p className="text-xs text-[#F4EEE1]/78 mt-4">Beliefs are described neutrally and historically, never endorsed or mocked.</p></div>
          <div className="card p-6"><h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B]">Key sites and archaeology</h2>
            <ul className="mt-3 grid gap-2 text-sm">{c.keySites.map((k) => <li key={k}>{k}</li>)}</ul>
            {relPlaces.map((p) => <Link key={p.slug} href={`/places/${p.slug}/`} className="block text-sm underline decoration-[#C6A15B]/50 mt-2">{p.name} place guide</Link>)}</div>
        </div>
        <h2 className="font-display text-3xl mt-10">Decline, continuity and legacy</h2>
        <div className="prose-hist mt-3"><p>{c.legacy}</p></div>
        {evts.length > 0 && <section className="mt-12"><SectionHead kicker="Chronology" title="Dated events in its span" />
          <ol className="relative border-l border-[#C6A15B]/30 ml-2">{evts.map((t) => <TimelineRow key={t.slug} t={t} />)}</ol></section>}
        <div className="mt-10"><EraFinder civilizations={civilizations} events={timeline} /></div>
      </div>
    );
  }

  // Event template
  if (a === "events" && slug.length === 2 && timelineBySlug(b)) {
    const t = timelineBySlug(b)!;
    const idx = timeline.findIndex((x) => x.slug === t.slug);
    const period = periodForYear(t.year);
    const contemporary = civilizations.filter((c) => t.year >= c.startYear && t.year <= c.endYear).slice(0, 4);
    return (
      <div className={narrow}>
        <Breadcrumbs items={[{ label: "Events", href: "/events/" }, { label: t.title }]} />
        <div className="text-xs uppercase tracking-wider text-[#E3C888] font-mono2">{t.yearLabel} | {t.subject}</div>
        <h1 className="font-display text-4xl md:text-5xl leading-tight mt-3">{t.title}</h1>
        <div className="prose-hist mt-6"><p>{t.summary}</p></div>
        <div className="mt-6">{facts([["Date", t.yearLabel], ["Subject", t.subject], ["Period", period ? period.name : "Outside period spans"], ["Era category", eventCategory(t)], ["Type", eventType(t)]])}</div>
        {contemporary.length > 0 && <section className="mt-12"><SectionHead kicker="Historical context" title="Civilizations active at the time" />
          <div className="grid gap-5 md:grid-cols-2">{contemporary.map((c) => <CivilizationCard key={c.slug} c={c} />)}</div></section>}
        <p className="text-xs text-[#F4EEE1]/78 mt-8">Interpretations of causes and consequences are covered in related articles and the Research Library. Estimated or disputed dates are labelled c. in the date itself.</p>
        <div className="grid sm:grid-cols-2 gap-4 mt-10">
          {timeline[idx - 1] ? <Link href={`/events/${timeline[idx - 1].slug}/`} className="card p-5 block"><span className="text-xs uppercase tracking-wider text-[#C6A15B]">Before: {timeline[idx - 1].yearLabel}</span><span className="font-display text-lg block mt-1">{timeline[idx - 1].title}</span></Link> : <span />}
          {timeline[idx + 1] ? <Link href={`/events/${timeline[idx + 1].slug}/`} className="card p-5 block text-right"><span className="text-xs uppercase tracking-wider text-[#C6A15B]">After: {timeline[idx + 1].yearLabel}</span><span className="font-display text-lg block mt-1">{timeline[idx + 1].title}</span></Link> : <span />}
        </div>
      </div>
    );
  }

  // Person template
  if (a === "people" && slug.length === 2 && personBySlug(b)) {
    const p = personBySlug(b)!;
    return (
      <div className={narrow}>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Person", name: p.name, description: p.summary }} />
        <Breadcrumbs items={[{ label: "People", href: "/people/" }, { label: p.name }]} />
        <div className="text-xs uppercase tracking-wider text-[#E3C888] font-mono2">{p.dates} | {p.role}</div>
        <h1 className="font-display text-4xl md:text-5xl mt-3">{p.name}</h1>
        <div className="flex flex-wrap gap-3 mt-5"><BookmarkButton href={`/people/${p.slug}/`} title={p.name} type="Person" />
          <Link href="/ai-discovery/people-connections/" className="btn-ghost text-sm">People connections</Link></div>
        <div className="prose-hist mt-6"><p>{p.summary}</p></div>
        <div className="mt-6">{facts([["Dates", p.dates], ["Role", p.role], ["Evidence note", "Well-documented figure; disputed claims are not stated as fact"]])}</div>
        <h2 className="font-display text-3xl mt-10">Impact and legacy</h2>
        <div className="prose-hist mt-3"><p>{p.legacy}</p></div>
        <section className="mt-14"><SectionHead kicker="More people" title="Other lives" />
          <div className="grid gap-5 md:grid-cols-2">{people.filter((x) => x.slug !== p.slug).slice(0, 4).map((o) => <PersonCard key={o.slug} p={o} />)}</div></section>
      </div>
    );
  }

  // War template
  if (a === "wars" && slug.length === 2 && warBySlug(b)) {
    const w = warBySlug(b)!;
    const list = (title: string, items: string[]) => (
      <div className="card p-6"><h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B]">{title}</h2>
        <ul className="mt-3 grid gap-2 text-sm text-[#F4EEE1]/88">{items.map((i) => <li key={i}>{i}</li>)}</ul></div>
    );
    return (
      <div className={narrow}>
        <Breadcrumbs items={[{ label: "Wars & Conflicts", href: "/wars/" }, { label: w.name }]} />
        <div className="text-xs uppercase tracking-wider text-[#E3C888] font-mono2">{w.dates} | {w.category}</div>
        <h1 className="font-display text-4xl md:text-5xl leading-tight mt-3">{w.name}</h1>
        <div className="prose-hist mt-6"><p>{w.summary}</p></div>
        <div className="mt-6">{facts([["Dates", w.dates], ["Sides", w.sides], ["Category", w.category]])}</div>
        <div className="grid md:grid-cols-3 gap-5 mt-6">
          {list("Causes", w.causes)}{list("Turning points", w.turningPoints)}{list("Consequences", w.consequences)}
        </div>
        <h2 className="font-display text-3xl mt-10">How historians interpret it</h2>
        <div className="prose-hist mt-3"><p>{w.interpretations}</p></div>
        <p className="text-xs text-[#F4EEE1]/78 mt-6">Covered objectively. Violence is never glorified, and casualty figures are only stated where they are well established.</p>
      </div>
    );
  }

  // Place template
  if (a === "places" && slug.length === 2 && placeBySlug(b)) {
    const p = placeBySlug(b)!;
    const civ = p.relatedCivilization ? civilizationBySlug(p.relatedCivilization) : undefined;
    return (
      <div className={narrow}>
        <Breadcrumbs items={[{ label: "Places", href: "/places/" }, { label: p.name }]} />
        <div className="text-xs uppercase tracking-wider text-[#E3C888]">{p.country} | {p.period}</div>
        <h1 className="font-display text-4xl md:text-5xl mt-3">{p.name}</h1>
        <div className="prose-hist mt-6"><p>{p.summary}</p></div>
        <div className="mt-6">{facts([["Modern location", p.country], ["Period", p.period], ["Approximate coordinates", `${p.lat.toFixed(2)}, ${p.lng.toFixed(2)}`], ["Related civilization", civ ? civ.name : "None recorded"]])}</div>
        <h2 className="font-display text-3xl mt-10">Significance</h2>
        <div className="prose-hist mt-3"><p>{p.significance}</p></div>
        {civ && <div className="mt-8"><CivilizationCard c={civ} /></div>}
        <Link href="/ai-discovery/map-explorer/" className="btn-ghost mt-8">See it on the map explorer</Link>
      </div>
    );
  }

  // Discovery and mystery templates
  if ((a === "discoveries" || a === "mysteries") && slug.length === 2 && discoveryBySlug(b)) {
    const d = discoveryBySlug(b)!;
    const isMystery = a === "mysteries";
    return (
      <div className={narrow}>
        <Breadcrumbs items={[{ label: isMystery ? "Mysteries" : "Discoveries", href: isMystery ? "/mysteries/" : "/discoveries/" }, { label: d.title }]} />
        <div className="flex flex-wrap gap-2 items-center">
          <EvidenceBadge status={isMystery ? mysteryLabel(d) : d.evidenceStatus} />
          <span className="text-xs uppercase tracking-wider text-[#F4EEE1]/78 font-mono2">{d.yearFound} | {d.location}</span>
        </div>
        <h1 className="font-display text-4xl md:text-5xl leading-tight mt-4">{d.title}</h1>
        <p className="mt-5 text-lg text-[#F4EEE1]/85 leading-relaxed">{d.dek}</p>
        <div className="flex flex-wrap gap-3 mt-5"><BookmarkButton href={`/discoveries/${d.slug}/`} title={d.title} type="Discovery" /></div>
        <div className="mt-6">{facts([["Found / recognised", d.yearFound], ["Where", d.location], ["Evidence status", d.evidenceStatus], ["Mystery label", mysteryLabel(d)]])}</div>
        <div className="prose-hist mt-8"><p>{d.summary}</p></div>
        <h2 className="font-display text-3xl mt-10">Significance</h2>
        <div className="prose-hist mt-3"><p>{d.significance}</p></div>
        <div className="card p-6 mt-8">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B]">Unknowns and open questions</h2>
          <ul className="mt-3 grid gap-2 text-sm text-[#F4EEE1]/90">
            {d.openQuestions.map((q) => <li key={q} className="flex gap-2"><span className="text-[#C6A15B]" aria-hidden="true">?</span>{q}</li>)}
          </ul>
          <p className="text-xs text-[#F4EEE1]/78 mt-4">Labels: verified evidence is settled by physical evidence. Credible hypothesis is supported but unproven. Disputed means specialists disagree. Legend and unsupported speculation are never presented as fact.</p>
        </div>
        <section className="mt-14"><SectionHead kicker="More discoveries" title="Keep exploring" />
          <div className="grid gap-5 md:grid-cols-3">{discoveries.filter((x) => x.slug !== d.slug).slice(0, 3).map((o) => <DiscoveryCard key={o.slug} d={o} />)}</div></section>
      </div>
    );
  }

  // Source template (primary sources + research library)
  if ((a === "primary-sources" || a === "research-library") && slug.length === 2 && sourceBySlug(b)) {
    const s = sourceBySlug(b)!;
    return (
      <div className={narrow}>
        <Breadcrumbs items={[{ label: a === "primary-sources" ? "Primary Sources" : "Research Library", href: `/${a}/` }, { label: s.title }]} />
        <div className="text-xs uppercase tracking-wider text-[#E3C888] font-mono2">{s.type} | {s.date} | {s.language}</div>
        <h1 className="font-display text-4xl md:text-5xl leading-tight mt-3">{s.title}</h1>
        <div className="prose-hist mt-6"><p>{s.summary}</p></div>
        <div className="mt-6">{facts([
          ["Creator", s.creator], ["Date / period", s.date], ["Origin", s.origin], ["Language", s.language],
          ["Type", s.type], ["Form", s.form], ["Holding institution", s.holdingInstitution],
          ["Access", s.access], ["Copyright status", s.copyright],
        ])}</div>
        <h2 className="font-display text-3xl mt-10">Provenance</h2>
        <div className="prose-hist mt-3"><p>{s.provenance}</p></div>
        <div className="flex flex-wrap gap-2 mt-6">
          {s.relatedTopics.map((t) => <span key={t} className="chip">{t}</span>)}
        </div>
        <p className="text-xs text-[#F4EEE1]/78 mt-8">Summary and metadata only. No copyrighted text is reproduced, and holdings are stated only where they are well known.</p>
      </div>
    );
  }

  // Glossary term
  if (a === "glossary" && slug.length === 2 && glossaryBySlug(b)) {
    const g = glossaryBySlug(b)!;
    return (
      <div className={narrow}>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "DefinedTerm", name: g.term, description: g.definition, inDefinedTermSet: `${site.url}/glossary/` }} />
        <Breadcrumbs items={[{ label: "Glossary", href: "/glossary/" }, { label: g.term }]} />
        <h1 className="font-display text-4xl md:text-5xl">{g.term}</h1>
        <p className="mt-5 text-lg text-[#F4EEE1]/90 leading-relaxed">{g.definition}</p>
        <div className="prose-hist mt-6"><p>{g.detail}</p></div>
        {g.related.length > 0 && (
          <div className="mt-8"><h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B]">Related terms</h2>
            <div className="flex flex-wrap gap-2 mt-3">
              {g.related.map((r) => {
                const target = glossary.find((x) => x.term.toLowerCase() === r.toLowerCase());
                return target ? <Link key={r} href={`/glossary/${target.slug}/`} className="chip hover:border-[#E3C888]">{r}</Link> : <span key={r} className="chip">{r}</span>;
              })}
            </div></div>
        )}
      </div>
    );
  }

  // Learning path
  if (a === "learning" && slug.length === 2 && pathBySlug(b)) {
    const p = pathBySlug(b)!;
    return (
      <div className={narrow}>
        <Breadcrumbs items={[{ label: "Learn", href: "/learning/" }, { label: p.name }]} />
        <div className="text-xs uppercase tracking-wider text-[#E3C888]">{p.difficulty} | {p.hours} | {p.modules.length} modules</div>
        <h1 className="font-display text-4xl md:text-5xl mt-3">{p.name}</h1>
        <p className="mt-5 text-lg text-[#F4EEE1]/85">{p.desc}</p>
        <div className="card p-6 mt-8">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B]">Learning objectives</h2>
          <ul className="mt-3 grid gap-2 text-sm">{p.objectives.map((o) => <li key={o} className="flex gap-2"><span className="text-[#C6A15B]" aria-hidden="true">◆</span>{o}</li>)}</ul>
        </div>
        <h2 className="font-display text-3xl mt-12 mb-6">Modules and progress</h2>
        <LearningProgress slug={p.slug} modules={p.modules} />
        <section className="mt-12"><SectionHead kicker="Read alongside" title="Articles for this path" />
          <div className="grid gap-5 md:grid-cols-2">{articles.slice(0, 4).map((x) => <ArticleCard key={x.slug} a={x} />)}</div></section>
        <div className="card mt-12 p-6">
          <h2 className="font-display text-2xl mb-4">Check your understanding</h2>
          <Quiz questions={quiz.slice(0, 5)} />
        </div>
      </div>
    );
  }

  // Topic page
  if (a === "topics" && slug.length === 2) {
    const t = topics.find((x) => x.slug === b);
    if (!t) notFound();
    const kw = t.name.split(" ")[0].toLowerCase();
    const rel = articles.filter((x) => (x.title + x.dek).toLowerCase().includes(kw)).slice(0, 6);
    return (
      <div className={wrap}>
        <Breadcrumbs items={[{ label: "Topics", href: "/topics/" }, { label: t.name }]} />
        {hero("Topic", t.name, t.desc, "topics")}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 mt-12">
          {(rel.length ? rel : articles.slice(0, 6)).map((x) => <ArticleCard key={x.slug} a={x} />)}
        </div>
        <div className="flex flex-wrap gap-2 mt-10">
          {topics.filter((x) => x.slug !== t.slug).map((x) => <Link key={x.slug} href={`/topics/${x.slug}/`} className="chip py-1.5 px-3 hover:border-[#E3C888]">{x.name}</Link>)}
        </div>
      </div>
    );
  }

  // Section hubs and subcategories
  const section = sectionBySlug(a);
  if (section && slug.length <= 2) {
    const subPage = slug.length === 2 ? section.subs.find((s) => s.slug === b) : undefined;
    if (slug.length === 2 && !subPage) notFound();
    const title = subPage ? subPage.name : section.name;
    const desc = subPage ? subPage.desc : section.desc;
    const graph = buildGraph();
    const aiArticles = articles.filter((x) => x.category === "ai-and-history");
    const archArticles = articles.filter((x) => x.category === "archaeology" || x.category === "discoveries");
    const body = (() => {
      if (a === "periods") return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {periods.map((p) => <Link key={p.slug} href={`/periods/${p.slug}/`} className="card p-5 block">
            <span className="font-display text-xl">{p.name}</span>
            <span className="block text-sm text-[#E3C888] mt-1 font-mono2">{p.span}</span>
            <span className="block text-sm text-[#F4EEE1]/78 mt-3">{p.overview.slice(0, 140)}…</span></Link>)}
        </div>);
      if (a === "civilizations") return <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{civilizations.map((c) => <CivilizationCard key={c.slug} c={c} />)}</div>;
      if (a === "events") {
        const list = !subPage ? timeline : timeline.filter((t) => eventCategory(t) === b || eventType(t) === b);
        return (<>
          <div className="flex flex-wrap gap-2 mb-8">
            <Link href="/events/" className="chip py-1.5 px-3 hover:border-[#E3C888]">All events</Link>
            {section.subs.map((s) => <Link key={s.slug} href={`/events/${s.slug}/`} className="chip py-1.5 px-3 hover:border-[#E3C888]">{s.name}</Link>)}
          </div>
          <ol className="relative border-l border-[#C6A15B]/30 ml-2">{(list.length ? list : timeline).map((t) => <TimelineRow key={t.slug} t={t} />)}</ol>
        </>);
      }
      if (a === "people") return <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{people.map((p) => <PersonCard key={p.slug} p={p} />)}</div>;
      if (a === "wars") {
        const list = !subPage ? wars : wars.filter((w) => w.category === b);
        return (<>
          <div className="flex flex-wrap gap-2 mb-8">
            <Link href="/wars/" className="chip py-1.5 px-3 hover:border-[#E3C888]">All wars</Link>
            {section.subs.map((s) => <Link key={s.slug} href={`/wars/${s.slug}/`} className="chip py-1.5 px-3 hover:border-[#E3C888]">{s.name}</Link>)}
          </div>
          {list.length ? <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{list.map((w) => <WarCard key={w.slug} w={w} />)}</div>
            : <p className="text-[#F4EEE1]/82">No wars in this category in the current dataset. The category is part of the architecture and will fill as records are added; nothing is invented to fill it.</p>}
        </>);
      }
      if (a === "revolutions") return (<>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {wars.filter((w) => w.category === "independence-wars" || w.name.toLowerCase().includes("revolution")).map((w) => <WarCard key={w.slug} w={w} />)}
        </div>
        <ol className="relative border-l border-[#C6A15B]/30 ml-2 mt-12">
          {timeline.filter((t) => /revolution|independence|printing|industrial/i.test(t.title + t.summary)).map((t) => <TimelineRow key={t.slug} t={t} />)}
        </ol></>);
      if (a === "places") return (<>
        <MapExplorer places={places} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 mt-12">{places.map((p) => <PlaceCard key={p.slug} p={p} />)}</div></>);
      if (a === "archaeology") return (<>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{archArticles.map((x) => <ArticleCard key={x.slug} a={x} />)}</div>
        <section className="mt-14"><SectionHead kicker="Sites" title="Archaeological places" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{places.slice(0, 8).map((p) => <PlaceCard key={p.slug} p={p} />)}</div></section></>);
      if (a === "discoveries") return <DiscoveryExplorer discoveries={discoveries} />;
      if (a === "mysteries") return (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {mysteries.map((d) => (
            <article key={d.slug} className="card p-5 flex flex-col gap-3">
              <EvidenceBadge status={mysteryLabel(d)} />
              <h2 className="font-display text-xl"><Link href={`/mysteries/${d.slug}/`} className="hover:text-[#E3C888]">{d.title}</Link></h2>
              <p className="text-sm text-[#F4EEE1]/82">{d.dek}</p>
              <p className="text-xs text-[#F4EEE1]/78 mt-auto">Open: {d.openQuestions[0]}</p>
            </article>))}
        </div>);
      if (a === "timelines") return (<>
        <TimelineExplorer events={timeline} />
        <div className="mt-12"><EraFinder civilizations={civilizations} events={timeline} /></div></>);
      if (a === "ai-discovery") {
        if (b === "ask") return <Assistant items={searchItems()} mode="ask" />;
        if (b === "explain") return <Assistant items={searchItems()} mode="explain" />;
        if (b === "research-assistant") return <Assistant items={searchItems()} mode="research" />;
        if (b === "compare") return <CompareTool civilizations={civilizations} people={people} wars={wars} periods={periods} />;
        if (b === "timeline-generator") return <TimelineExplorer events={timeline} />;
        if (b === "historical-context") return <EraFinder civilizations={civilizations} events={timeline} />;
        if (b === "source-explorer") return <SourceExplorer sources={sources} />;
        if (b === "map-explorer") return <MapExplorer places={places} />;
        if (b === "knowledge-graph" || b === "people-connections") return <KnowledgeGraph nodes={graph.nodes} edges={graph.edges} />;
        if (b === "civilization-explorer") return (<>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 mb-12">{civilizations.map((c) => <CivilizationCard key={c.slug} c={c} />)}</div>
          <CompareTool civilizations={civilizations} people={people} wars={wars} periods={periods} /></>);
        return (<>
          <Assistant items={searchItems()} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 mt-12">{aiArticles.map((x) => <ArticleCard key={x.slug} a={x} />)}</div></>);
      }
      if (a === "research-library" || a === "primary-sources") return <SourceExplorer sources={sources} />;
      if (a === "compare") return <CompareTool civilizations={civilizations} people={people} wars={wars} periods={periods} />;
      if (a === "topics") return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((t) => <Link key={t.slug} href={`/topics/${t.slug}/`} className="card p-5 block">
            <span className="font-display text-lg">{t.name}</span>
            <span className="block text-sm text-[#F4EEE1]/78 mt-2">{t.desc}</span></Link>)}
        </div>);
      if (a === "learning") return (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {learningPaths.map((p) => (
            <article key={p.slug} className="card p-5 flex flex-col">
              <div className="text-[11px] uppercase tracking-wider text-[#E3C888]">{p.difficulty} | {p.hours}</div>
              <h2 className="font-display text-xl mt-2"><Link href={`/learning/${p.slug}/`} className="hover:text-[#E3C888]">{p.name}</Link></h2>
              <p className="text-sm text-[#F4EEE1]/82 mt-2">{p.desc}</p>
              <span className="text-xs text-[#F4EEE1]/78 mt-auto pt-3">{p.modules.length} modules, local progress</span>
            </article>))}
        </div>);
      if (a === "glossary") return <GlossarySearch terms={glossary} />;
      if (a === "resources") return (<>
        <div className="grid gap-8">
          <EraFinder civilizations={civilizations} events={timeline} />
          <DateConverter />
          <div className="card p-6"><h2 className="font-display text-2xl mb-4">History quiz, {quiz.length} questions</h2><Quiz questions={quiz} /></div>
          <div className="grid gap-5 md:grid-cols-3">
            {[["Timeline Explorer", "/timelines/", `Filter ${timeline.length} events.`], ["Discovery Explorer", "/discoveries/", "Filter by evidence status."],
              ["Glossary", "/glossary/", `${glossary.length} defined terms.`], ["Knowledge Graph", "/ai-discovery/knowledge-graph/", "Connected entities."],
              ["Map Explorer", "/ai-discovery/map-explorer/", "Approximate place map."], ["Compare History", "/compare/", "Structured comparison."]].map(([label, href, d]) => (
              <Link key={href} href={href} className="card p-6 block"><span className="font-display text-xl">{label}</span>
                <span className="block text-sm text-[#F4EEE1]/82 mt-2">{d}</span></Link>))}
          </div>
        </div></>);
      // history hub and generic subcategories
      return (<>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {periods.map((p) => <Link key={p.slug} href={`/periods/${p.slug}/`} className="card p-5 block">
            <span className="font-display text-lg">{p.name}</span>
            <span className="block text-sm text-[#E3C888] mt-1 font-mono2">{p.span}</span></Link>)}
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 mt-12">
          {articles.slice(0, 6).map((x) => <ArticleCard key={x.slug} a={x} />)}
        </div></>);
    })();
    return (
      <div className={wrap}>
        <Breadcrumbs items={subPage ? [{ label: section.name, href: `/${section.slug}/` }, { label: subPage.name }] : [{ label: section.name }]} />
        {hero(subPage ? section.name : section.tagline, title, desc, section.slug)}
        {!subPage && section.subs.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-10">
            {section.subs.map((s) => (
              <Link key={s.slug} href={`/${section.slug}/${s.slug}/`} className="card p-5 block">
                <span className="font-display text-lg">{s.name}</span>
                <span className="block text-sm text-[#F4EEE1]/78 mt-2">{s.desc}</span>
              </Link>
            ))}
          </div>
        )}
        <div className="mt-12">{body}</div>
        <section className="mt-16">
          <SectionHead kicker="Explore with AI" title="Ask about this section" desc="Structured retrieval with citations to curated records." />
          <Assistant items={searchItems()} />
        </section>
        <section className="mt-16">
          <SectionHead kicker="Related sections" title="Continue exploring" />
          <div className="flex flex-wrap gap-2">
            {sections.filter((s) => s.slug !== section.slug).slice(0, 12).map((s) => (
              <Link key={s.slug} href={`/${s.slug}/`} className="chip py-1.5 px-3 text-sm hover:border-[#E3C888]">{s.name}</Link>
            ))}
          </div>
        </section>
      </div>
    );
  }

  notFound();
}
