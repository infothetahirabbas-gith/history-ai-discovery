import { sections, corePages, site } from "./site";
import {
  articles, civilizations, discoveries, timeline, glossary, people,
  periods, wars, places, sources, learningPaths, topics, mysteries,
} from "./content";

export type RouteInfo = { path: string; title: string; desc: string; type: string; index: boolean; updated?: string };
const SEO_TITLES: Record<string, string> = {
  "alexander-the-great-empire": "Alexander the Great: Empire Built in 13 Years",
  "aztec-civilization-tenochtitlan": "Aztec Civilization and Tenochtitlan, the Lake City",
  "ancient-dna-explained-neanderthals": "Ancient DNA: What Neanderthal Genomes Reveal",
  "antikythera-mechanism-ancient-computer": "Antikythera Mechanism: Ancient Greek Computer",
  "ai-corona-satellite-archaeology-mesopotamia": "AI and Spy Satellites Find Lost Mesopotamian Sites",
  "black-death-plague-europe": "Black Death: How Plague Remade Medieval Europe",
  "cleopatra-last-pharaoh-egypt": "Cleopatra VII: Last Pharaoh of Ptolemaic Egypt",
  "silk-road-explained": "Silk Road Explained: China to Europe Routes",
  "colosseum-gladiators-rome": "Colosseum and Gladiators: Inside Rome's Arena",
  "medieval-castles-how-built": "Medieval Castles: How They Were Built",
};

export function allRoutes(): RouteInfo[] {
  const r: RouteInfo[] = [
    { path: "/", title: `${site.name} | ${site.headline}`, desc: site.description, type: "home", index: true },
    { path: "/today-in-history/", title: "Today in History: Events, Births, Deaths and Discoveries", desc: "What happened on this date across the centuries, with a date browser for any day of the year.", type: "today", index: true },
    { path: "/articles/", title: "Historical Stories and Articles", desc: "Narrative articles on civilizations, archaeology, discoveries and AI-assisted history.", type: "articles", index: true },
  ];
  for (const s of sections) {
    r.push({ path: `/${s.slug}/`, title: `${s.name} | ${site.name}`, desc: s.desc, type: "section", index: true });
    for (const sub of s.subs) {
      if (s.slug === "learning" || s.slug === "periods") continue;
      r.push({ path: `/${s.slug}/${sub.slug}/`, title: `${sub.name} | ${s.name}`, desc: sub.desc, type: "subcategory", index: true });
    }
  }
  for (const p of periods) r.push({ path: `/periods/${p.slug}/`, title: `${p.name} (${p.span}): Overview, Timeline and Civilizations`, desc: p.overview, type: "period", index: true });
  for (const a of articles) r.push({ path: `/articles/${a.slug}/`, title: SEO_TITLES[a.slug] || a.title, desc: a.dek, type: "article", index: true, updated: a.datePublished });
  for (const c of civilizations) r.push({ path: `/civilizations/${c.slug}/`, title: `${c.name}: Civilization Profile, Timeline and Legacy`, desc: c.summary, type: "civilization", index: true });
  for (const d of discoveries) r.push({ path: `/discoveries/${d.slug}/`, title: `${d.title}: Discovery, Evidence and Open Questions`, desc: d.dek, type: "discovery", index: true });
  for (const d of mysteries) r.push({ path: `/mysteries/${d.slug}/`, title: `${d.title}: Mystery, Evidence and Interpretations`, desc: d.dek, type: "mystery", index: true });
  for (const t of timeline) r.push({ path: `/events/${t.slug}/`, title: `${t.yearLabel}: ${t.title}`, desc: t.summary, type: "event", index: true });
  for (const p of people) r.push({ path: `/people/${p.slug}/`, title: `${p.name}: ${p.role}`, desc: p.summary, type: "person", index: true });
  for (const w of wars) r.push({ path: `/wars/${w.slug}/`, title: `${w.name} (${w.dates}): Causes, Turning Points and Consequences`, desc: w.summary, type: "war", index: true });
  for (const p of places) r.push({ path: `/places/${p.slug}/`, title: `${p.name}: Historic Place Guide`, desc: p.summary, type: "place", index: true });
  for (const s of sources) {
    r.push({ path: `/primary-sources/${s.slug}/`, title: `${s.title}: Primary Source Record`, desc: s.summary, type: "source", index: true });
    r.push({ path: `/research-library/${s.slug}/`, title: `${s.title}: Research Library Record`, desc: s.summary, type: "source", index: true });
  }
  for (const g of glossary) r.push({ path: `/glossary/${g.slug}/`, title: `${g.term}: Definition and Explanation`, desc: g.definition, type: "glossary", index: true });
  for (const p of learningPaths) r.push({ path: `/learning/${p.slug}/`, title: `${p.name} Learning Path`, desc: p.desc, type: "learning", index: true });
  for (const t of topics) r.push({ path: `/topics/${t.slug}/`, title: `${t.name} Across History`, desc: t.desc, type: "topic", index: true });
  for (const p of corePages) r.push({ path: `/${p.slug}/`, title: `${p.title} | ${site.name}`, desc: p.desc, type: "static", index: true });
  r.push({ path: "/search/", title: "Search", desc: "Unified search across articles, events, people, civilizations, periods, places, sources and glossary.", type: "search", index: false });
  r.push({ path: "/admin/", title: "Admin Dashboard", desc: "CMS dashboard with real content counts. Database persistence is pending configuration.", type: "admin", index: false });
  const seen = new Map<string, RouteInfo>();
  for (const x of r) if (!seen.has(x.path)) seen.set(x.path, x);
  const routes = [...seen.values()];
  const newest = routes.reduce((m, x) => (x.updated && x.updated > m ? x.updated : m), "");
  for (const x of routes) if ((x.path === "/" || x.path === "/articles/") && newest) x.updated = newest;
  const counts = new Map<string, number>();
  for (const x of routes) counts.set(x.desc, (counts.get(x.desc) || 0) + 1);
  for (const x of routes) {
    let d = x.desc.trim();
    const dup = (counts.get(x.desc) || 0) > 1;
    const limit = dup ? 118 : 170;
    if (d.length > limit) { const cut = d.slice(0, limit - 3); d = `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "")}.`; }
    if (dup) d = `${d.replace(/\.$/, "")} (${x.path.replace(/\//g, " ").trim()}).`;
    if (d.length < 70) d = `${d.replace(/\.$/, "")}. Evidence, chronology, key questions and related reading on this site.`;
    if (d.length > 170) { const cut = d.slice(0, 167); d = `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "")}.`; }
    x.desc = d;
  }
  return routes;
}
export const indexableRoutes = () => allRoutes().filter((x) => x.index);
