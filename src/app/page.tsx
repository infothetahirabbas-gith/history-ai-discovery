import Link from "next/link";
import type { Metadata } from "next";
import {
  articles, civilizations, discoveries, glossary, mysteries, people, periods,
  places, quiz, sources, timeline, todayEntries, wars, learningPaths, topics,
} from "@/lib/content";
import { site } from "@/lib/site";
import { searchItems } from "@/lib/search-index";
import {
  ArticleCard, CivilizationCard, DiscoveryCard, EvidenceBadge, PersonCard,
  PlaceCard, SectionHead, SourceCard, TimelineRow, WarCard,
} from "@/components/ui";
import { Assistant, CompareTool, EraFinder, MapExplorer, Quiz, TodayInHistory } from "@/components/tools";

export const metadata: Metadata = {
  title: `${site.name} | ${site.headline}`,
  description: "A digital museum, publication, interactive atlas and research library for the entire story of human history, with evidence labelled on every claim.",
  alternates: { canonical: "/" },
};

const wrap = "mx-auto max-w-[90rem] px-4";
const band = "border-y border-[#E3C888]/18 bg-gradient-to-b from-[#11151D] via-[#0E1118] to-[#11151D] shadow-[inset_0_1px_0_rgba(240,207,126,.12)]";

export default function Home() {
  const aiArticles = articles.filter((a) => a.category === "ai-and-history");
  const marquee = timeline.filter((_, i) => i % 3 === 0);
  const stats: [string, string][] = [
    [String(articles.length), "Articles"], [String(civilizations.length), "Civilizations"],
    [String(timeline.length), "Dated events"], [String(discoveries.length), "Discoveries"],
    [String(sources.length), "Primary sources"], [String(glossary.length), "Glossary terms"],
  ];
  return (
    <>
      {/* 1 Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[34rem] w-[34rem] rounded-full border border-[#C6A15B]/15 spin-slow" />
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-[24rem] w-[24rem] rounded-full border border-dashed border-[#C6A15B]/20 spin-slow" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0B0E13] to-transparent" />
        </div>
        <div className={`relative ${wrap} pt-20 pb-16 text-center md:pt-24`}>
          <p className="rise text-xs font-bold uppercase tracking-[0.28em] text-[#E3C888]">History / AI Discovery <span className="mx-2 text-[#C6A15B]" aria-hidden="true">|</span> <span className="normal-case tracking-normal text-[#F4EEE1]/82">{site.brandTagline}</span></p>
          <h1 className="rise rise-1 font-display text-5xl sm:text-6xl md:text-8xl leading-[1.02] mt-6">
            Discover the Past. <span className="gold-text">Understand the Present.</span><br className="hidden md:block" /> Explore What Comes Next.
          </h1>
          <p className="rise rise-2 mx-auto mt-6 max-w-3xl text-lg text-[#F4EEE1]/82 leading-relaxed">
            A digital museum, premium publication, interactive atlas, research library and AI knowledge
            engine for the entire story of human history. Evidence labelled, uncertainty admitted.
          </p>
          <div className="rise rise-3 mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/ai-discovery/ask/" className="btn-gold">Ask History AI</Link>
            <Link href="/history/" className="btn-ghost">Explore history</Link>
            <Link href="/today-in-history/" className="btn-ghost">Today in history</Link>
          </div>
          <form action="/search/" method="get" className="rise rise-3 mx-auto mt-10 flex max-w-2xl items-center gap-2 rounded-2xl border border-[#C6A15B]/55 bg-[#12161F]/92 p-2 shadow-[0_20px_50px_rgba(0,0,0,.5)] backdrop-blur focus-within:border-[#E3C888] focus-within:ring-2 focus-within:ring-[#C6A15B]/40" role="search">
            <label className="sr-only" htmlFor="hero-search">Search history</label>
            <input id="hero-search" name="q" placeholder="Search Egypt, Rome, scrolls, LiDAR, wars, people..."
              className="flex-1 bg-transparent px-4 py-3 text-base text-[#F4EEE1] placeholder:text-[#F4EEE1]/65 focus:outline-none" />
            <button type="submit" className="btn-gold shrink-0">Search</button>
          </form>
          <div className="rise rise-3 mx-auto mt-4 flex max-w-2xl flex-wrap items-center justify-center gap-2 text-sm">
            <span className="text-[#F4EEE1]/82">Try:</span>
            {[["Rosetta Stone", "/search/?q=Rosetta+Stone"], ["Roman Empire", "/search/?q=Roman+Empire"], ["LiDAR", "/search/?q=LiDAR"], ["Indus Valley", "/search/?q=Indus+Valley"]].map(([label, href]) => (
              <Link key={href} href={href} className="chip hover:border-[#E3C888]">{label}</Link>
            ))}
          </div>
          <div className="rise rise-3 mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-x-1 gap-y-2" aria-label="Eras">
            {periods.map((p, i) => (
              <span key={p.slug} className="flex items-center">
                <Link href={`/periods/${p.slug}/`} className="chip py-1.5 px-3 text-[13px] hover:border-[#E3C888] hover:bg-[#C6A15B]/20">{p.name}</Link>
                {i < periods.length - 1 && <span className="mx-1 h-px w-4 bg-gradient-to-r from-[#C6A15B] to-transparent" aria-hidden="true" />}
              </span>
            ))}
          </div>
          <dl className="rise rise-3 mx-auto mt-12 grid max-w-4xl grid-cols-2 md:grid-cols-6 gap-3 text-center">
            {stats.map(([n, label]) => (
              <div key={label} className="rounded-2xl border border-[#C6A15B]/40 bg-[#12161F]/92 px-2 py-5 shadow-[0_14px_30px_rgba(0,0,0,.45)]">
                <dd className="font-display text-4xl text-[#E3C888]">{n}</dd>
                <dt className="text-[11px] uppercase tracking-wider text-[#F4EEE1]/78 mt-1">{label}</dt>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative border-y border-[#C6A15B]/30 bg-[#0E1118]/85 py-3 overflow-hidden" aria-hidden="true">
          <div className="marquee-track flex w-max gap-10 whitespace-nowrap text-sm text-[#F4EEE1]/82">
            {[...marquee, ...marquee].map((t, i) => (
              <span key={i}><span className="text-[#E3C888] font-semibold font-mono2">{t.yearLabel}</span> {t.title}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 2 AI Discovery */}
      <section className={`${wrap} py-16`}>
        <SectionHead kicker="AI Discovery Engine" title="Ask the past a question" desc="Structured answers with citations to curated records. Honest retrieval until an AI provider key is connected, never invented references." />
        <Assistant items={searchItems()} />
        <div className="flex flex-wrap gap-2 mt-6">
          {[["Explain History", "/ai-discovery/explain/"], ["Compare History", "/compare/"], ["Timeline Generator", "/ai-discovery/timeline-generator/"],
            ["Knowledge Graph", "/ai-discovery/knowledge-graph/"], ["Map Explorer", "/ai-discovery/map-explorer/"], ["Source Explorer", "/ai-discovery/source-explorer/"],
            ["People Connections", "/ai-discovery/people-connections/"], ["Research Assistant", "/ai-discovery/research-assistant/"]].map(([label, href]) => (
            <Link key={href} href={href} className="chip py-1.5 px-3 text-sm hover:border-[#E3C888]">{label}</Link>
          ))}
        </div>
      </section>

      {/* 3 Explore History */}
      <section className={band}><div className={`${wrap} py-16`}>
        <SectionHead kicker="Explore History" title="Eight periods, one connected story" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {periods.map((p) => (
            <Link key={p.slug} href={`/periods/${p.slug}/`} className="card p-5 block">
              <span className="font-display text-xl">{p.name}</span>
              <span className="block text-sm text-[#E3C888] mt-1 font-mono2">{p.span}</span>
              <span className="block text-sm text-[#F4EEE1]/78 mt-3 leading-relaxed">{p.overview.slice(0, 130)}…</span>
            </Link>
          ))}
        </div>
      </div></section>

      {/* 4 Historical Timeline */}
      <section className={`${wrap} py-16 grid gap-12 lg:grid-cols-2`}>
        <div>
          <SectionHead kicker="Historical Timeline" title="Moments that moved history" />
          <ol className="relative border-l border-[#C6A15B]/30 ml-2">
            {timeline.filter((_, i) => i % 6 === 0).slice(0, 7).map((t) => <TimelineRow key={t.slug} t={t} />)}
          </ol>
          <Link href="/timelines/" className="btn-ghost">Full timeline, {timeline.length} events</Link>
        </div>
        <div>
          <SectionHead kicker="Era Finder" title="What was happening in year X?" />
          <EraFinder civilizations={civilizations.map((c) => ({ slug: c.slug, name: c.name, period: c.period, startYear: c.startYear, endYear: c.endYear, region: c.region, summary: "", knownFor: [], keySites: [], legacy: "" }))} events={timeline.map((e) => ({ slug: e.slug, year: e.year, yearLabel: e.yearLabel, title: e.title, subject: e.subject, summary: "" }))} />
        </div>
      </section>

      {/* 5 Ancient Civilizations */}
      <section className={band}><div className={`${wrap} py-16`}>
        <SectionHead kicker="Civilizations" title="Whole worlds, profiled" desc="Geography, rulers, beliefs, writing, architecture, science, trade and legacy for every civilization." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {civilizations.slice(0, 6).map((c) => <CivilizationCard key={c.slug} c={c} />)}
        </div>
        <Link href="/civilizations/" className="btn-ghost mt-8">All {civilizations.length} civilizations</Link>
      </div></section>

      {/* 6 Major Historical Events */}
      <section className={`${wrap} py-16`}>
        <SectionHead kicker="Major Events" title="Turning points, dated and evidenced" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {timeline.filter((_, i) => i % 5 === 2).slice(0, 8).map((t) => (
            <article key={t.slug} className="card p-5">
              <div className="text-xs uppercase tracking-wider text-[#E3C888] font-mono2">{t.yearLabel} | {t.subject}</div>
              <h3 className="font-display text-lg mt-2"><Link href={`/events/${t.slug}/`} className="hover:text-[#E3C888]">{t.title}</Link></h3>
              <p className="text-sm text-[#F4EEE1]/82 mt-2 leading-relaxed">{t.summary}</p>
            </article>
          ))}
        </div>
        <Link href="/events/" className="btn-ghost mt-8">All events</Link>
      </section>

      {/* 7 Historical Personalities */}
      <section className={band}><div className={`${wrap} py-16`}>
        <SectionHead kicker="People" title="Lives behind the turning points" desc="Only well-documented figures, disputed claims labelled." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {people.slice(0, 8).map((p) => <PersonCard key={p.slug} p={p} />)}
        </div>
        <Link href="/people/" className="btn-ghost mt-8">All {people.length} people</Link>
      </div></section>

      {/* 8 Wars & Revolutions */}
      <section className={`${wrap} py-16`}>
        <SectionHead kicker="Wars & Revolutions" title="Studied objectively, never glorified" desc="Causes, turning points, consequences and how historians debate them." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {wars.slice(0, 6).map((w) => <WarCard key={w.slug} w={w} />)}
        </div>
        <div className="flex flex-wrap gap-3 mt-8">
          <Link href="/wars/" className="btn-ghost">All wars and conflicts</Link>
          <Link href="/revolutions/" className="btn-ghost">Revolutions</Link>
        </div>
      </section>

      {/* 9 Historical World Map */}
      <section className={band}><div className={`${wrap} py-16`}>
        <SectionHead kicker="Historical World Map" title="Where history happened" desc="Approximate locations, honestly labelled. Select a marker to open the place." />
        <MapExplorer places={places} />
      </div></section>

      {/* 10 Archaeological Discoveries */}
      <section className={`${wrap} py-16`}>
        <SectionHead kicker="Archaeological Discoveries" title="Finds that changed what we know" desc="Every discovery carries an evidence status, from confirmed to debated." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {discoveries.slice(0, 6).map((d) => <DiscoveryCard key={d.slug} d={d} />)}
        </div>
        <Link href="/discoveries/" className="btn-ghost mt-8">Open the discovery explorer</Link>
      </section>

      {/* 11 Historical Mysteries */}
      <section className={band}><div className={`${wrap} py-16`}>
        <SectionHead kicker="Historical Mysteries" title="Evidence first, mystery second" desc="Verified evidence, credible hypothesis, disputed, legend and unsupported speculation are kept separate. No manufactured mystery." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {mysteries.slice(0, 6).map((d) => (
            <article key={d.slug} className="card p-5 flex flex-col gap-3">
              <EvidenceBadge status={d.evidenceStatus} />
              <h3 className="font-display text-xl"><Link href={`/mysteries/${d.slug}/`} className="hover:text-[#E3C888]">{d.title}</Link></h3>
              <p className="text-sm text-[#F4EEE1]/82 leading-relaxed">{d.dek}</p>
              <p className="text-xs text-[#F4EEE1]/78 mt-auto">Open: {d.openQuestions[0]}</p>
            </article>
          ))}
        </div>
        <Link href="/mysteries/" className="btn-ghost mt-8">All mysteries, labelled</Link>
      </div></section>

      {/* 12 Today in History */}
      <section className={`${wrap} py-16`}>
        <SectionHead kicker="Today in History" title="On this date, across the centuries" desc={`${todayEntries.length} dated records of events, births, deaths and discoveries. Browse any date.`} />
        <TodayInHistory entries={todayEntries} />
      </section>

      {/* 13 Compare History */}
      <section className={band}><div className={`${wrap} py-16`}>
        <SectionHead kicker="Compare History" title="Side by side, structured" desc="Civilizations, people, wars and periods across background, geography, politics, culture, technology and influence." />
        <CompareTool civilizations={civilizations} people={people} wars={wars} periods={periods} />
      </div></section>

      {/* 14 Research Library */}
      <section className={`${wrap} py-16`}>
        <SectionHead kicker="Research Library" title="Primary sources, honestly catalogued" desc="Provenance, holding institution, access and copyright status on every record. Summaries only, no invented holdings." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sources.slice(0, 6).map((s) => <SourceCard key={s.slug} s={s} />)}
        </div>
        <div className="flex flex-wrap gap-3 mt-8">
          <Link href="/research-library/" className="btn-ghost">Research Library</Link>
          <Link href="/primary-sources/" className="btn-ghost">All primary sources</Link>
        </div>
      </section>

      {/* 15 Historical Stories */}
      <section className={band}><div className={`${wrap} py-16`}>
        <SectionHead kicker="Historical Stories" title="Start with these narratives" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.slice(0, 6).map((a) => <ArticleCard key={a.slug} a={a} />)}
        </div>
        <Link href="/articles/" className="btn-ghost mt-8">All {articles.length} articles</Link>
      </div></section>

      {/* 16 Historical Places */}
      <section className={`${wrap} py-16`}>
        <SectionHead kicker="Historical Places" title="Sites that still speak" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {places.slice(0, 8).map((p) => <PlaceCard key={p.slug} p={p} />)}
        </div>
        <Link href="/places/" className="btn-ghost mt-8">All {places.length} places</Link>
      </section>

      {/* 17 Learning Paths */}
      <section className={band}><div className={`${wrap} py-16`}>
        <SectionHead kicker="Learning Paths" title="Structured routes into history" desc="Objectives, difficulty, modules and local progress. No accreditation claimed." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {learningPaths.map((p) => (
            <article key={p.slug} className="card p-5 flex flex-col">
              <div className="text-[11px] uppercase tracking-wider text-[#E3C888]">{p.difficulty} | {p.hours}</div>
              <h3 className="font-display text-xl mt-2"><Link href={`/learning/${p.slug}/`} className="hover:text-[#E3C888]">{p.name}</Link></h3>
              <p className="text-sm text-[#F4EEE1]/82 mt-2">{p.desc}</p>
              <span className="text-xs text-[#F4EEE1]/78 mt-auto pt-3">{p.modules.length} modules</span>
            </article>
          ))}
        </div>
        <div className="card mt-10 p-6">
          <h3 className="font-display text-2xl mb-2">Quick check: history quiz</h3>
          <p className="text-sm text-[#F4EEE1]/82 mb-6">{quiz.length} questions with explanations. The first three are here, the full quiz is on the learning hub.</p>
          <Quiz questions={quiz.slice(0, 3)} />
          <Link href="/resources/" className="btn-ghost mt-6">Full quiz and tools</Link>
        </div>
      </div></section>

      {/* 18 Latest Discoveries (AI and history research) */}
      <section className={`${wrap} py-16`}>
        <SectionHead kicker="Latest in AI-Assisted Discovery" title="New tools for very old questions" desc="Machine learning reading carbonised scrolls, lasers mapping jungle cities, AI completing broken inscriptions. Reported with limits, not hype." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {aiArticles.slice(0, 6).map((a) => <ArticleCard key={a.slug} a={a} />)}
        </div>
      </section>

      {/* 19 Popular Topics */}
      <section className={band}><div className={`${wrap} py-16`}>
        <SectionHead kicker="Popular Topics" title="Themes across all of history" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((t) => (
            <Link key={t.slug} href={`/topics/${t.slug}/`} className="card p-5 block">
              <span className="font-display text-lg">{t.name}</span>
              <span className="block text-sm text-[#F4EEE1]/78 mt-2">{t.desc}</span>
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mt-8">
          {glossary.slice(0, 12).map((g) => (
            <Link key={g.slug} href={`/glossary/${g.slug}/`} className="chip py-1 px-3 hover:border-[#E3C888]">{g.term}</Link>
          ))}
          <Link href="/glossary/" className="chip py-1 px-3 text-[#E3C888]">All {glossary.length} terms</Link>
        </div>
      </div></section>

      {/* 20 Newsletter (footer follows) */}
      <section className={`${wrap} py-16`}>
        <div className="card p-8 md:p-12 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#C6A15B]">Newsletter</p>
          <h2 className="font-display text-3xl md:text-4xl mt-3">The discovery briefing</h2>
          <p className="mx-auto mt-4 max-w-2xl text-[#F4EEE1]/82 leading-relaxed">
            One short briefing on new discoveries, AI-and-history research and timeline additions is planned.
            The email provider is not connected yet, so there is no fake signup form here. The honest status
            page explains what happens when it launches.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/newsletter/" className="btn-gold">Newsletter status</Link>
            <Link href="/saved/" className="btn-ghost">Your saved items</Link>
          </div>
        </div>
      </section>
    </>
  );
}
