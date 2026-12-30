import {
  articles, civilizations, discoveries, glossary, people, timeline,
  periods, wars, places, sources, learningPaths, topics,
} from "./content";
import { sections, corePages } from "./site";
import type { SearchItem } from "@/components/tools";

export function searchItems(): SearchItem[] {
  const items: SearchItem[] = [];
  const push = (i: SearchItem) => items.push({ ...i, desc: i.desc.length > 160 ? `${i.desc.slice(0, 157).trimEnd()}...` : i.desc });
  for (const a of articles) push({ title: a.title, desc: a.dek, href: `/articles/${a.slug}/`, type: "Article" });
  for (const c of civilizations) push({ title: c.name, desc: c.summary, href: `/civilizations/${c.slug}/`, type: "Civilization" });
  for (const d of discoveries) push({ title: d.title, desc: d.dek, href: `/discoveries/${d.slug}/`, type: "Discovery" });
  for (const p of people) push({ title: p.name, desc: p.summary, href: `/people/${p.slug}/`, type: "Person" });
  for (const t of timeline) push({ title: `${t.yearLabel}: ${t.title}`, desc: t.summary, href: `/events/${t.slug}/`, type: "Event" });
  for (const w of wars) push({ title: w.name, desc: w.summary, href: `/wars/${w.slug}/`, type: "War" });
  for (const p of places) push({ title: p.name, desc: p.summary, href: `/places/${p.slug}/`, type: "Place" });
  for (const s of sources) push({ title: s.title, desc: s.summary, href: `/primary-sources/${s.slug}/`, type: "Primary Source" });
  for (const p of periods) push({ title: p.name, desc: p.overview, href: `/periods/${p.slug}/`, type: "Period" });
  for (const g of glossary) push({ title: g.term, desc: g.definition, href: `/glossary/${g.slug}/`, type: "Glossary" });
  for (const p of learningPaths) push({ title: `${p.name} Learning Path`, desc: p.desc, href: `/learning/${p.slug}/`, type: "Learning" });
  for (const t of topics) push({ title: t.name, desc: t.desc, href: `/topics/${t.slug}/`, type: "Topic" });
  for (const s of sections) {
    push({ title: s.name, desc: s.desc, href: `/${s.slug}/`, type: "Section" });
    for (const sub of s.subs) push({ title: sub.name, desc: sub.desc, href: `/${s.slug}/${sub.slug}/`, type: s.name });
  }
  for (const p of corePages) push({ title: p.title, desc: p.desc, href: `/${p.slug}/`, type: "Page" });
  push({ title: "Today in History", desc: "Events, births, deaths and discoveries for any date.", href: "/today-in-history/", type: "Tool" });
  push({ title: "Compare History", desc: "Compare civilizations, people, wars and periods side by side.", href: "/compare/", type: "Tool" });
  push({ title: "Knowledge Graph", desc: "Connected people, events, civilizations, places and discoveries.", href: "/ai-discovery/knowledge-graph/", type: "Tool" });
  return items;
}
