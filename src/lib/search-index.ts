import {
  articles, civilizations, discoveries, glossary, people, timeline,
  periods, wars, places, sources, learningPaths, topics,
} from "./content";
import { sections, corePages } from "./site";
import type { SearchItem } from "@/components/tools";

export function searchItems(): SearchItem[] {
  const items: SearchItem[] = [];
  for (const a of articles) items.push({ title: a.title, desc: a.dek, href: `/articles/${a.slug}/`, type: "Article" });
  for (const c of civilizations) items.push({ title: c.name, desc: c.summary, href: `/civilizations/${c.slug}/`, type: "Civilization" });
  for (const d of discoveries) items.push({ title: d.title, desc: d.dek, href: `/discoveries/${d.slug}/`, type: "Discovery" });
  for (const p of people) items.push({ title: p.name, desc: p.summary, href: `/people/${p.slug}/`, type: "Person" });
  for (const t of timeline) items.push({ title: `${t.yearLabel}: ${t.title}`, desc: t.summary, href: `/events/${t.slug}/`, type: "Event" });
  for (const w of wars) items.push({ title: w.name, desc: w.summary, href: `/wars/${w.slug}/`, type: "War" });
  for (const p of places) items.push({ title: p.name, desc: p.summary, href: `/places/${p.slug}/`, type: "Place" });
  for (const s of sources) items.push({ title: s.title, desc: s.summary, href: `/primary-sources/${s.slug}/`, type: "Primary Source" });
  for (const p of periods) items.push({ title: p.name, desc: p.overview, href: `/periods/${p.slug}/`, type: "Period" });
  for (const g of glossary) items.push({ title: g.term, desc: g.definition, href: `/glossary/${g.slug}/`, type: "Glossary" });
  for (const p of learningPaths) items.push({ title: `${p.name} Learning Path`, desc: p.desc, href: `/learning/${p.slug}/`, type: "Learning" });
  for (const t of topics) items.push({ title: t.name, desc: t.desc, href: `/topics/${t.slug}/`, type: "Topic" });
  for (const s of sections) {
    items.push({ title: s.name, desc: s.desc, href: `/${s.slug}/`, type: "Section" });
    for (const sub of s.subs) items.push({ title: sub.name, desc: sub.desc, href: `/${s.slug}/${sub.slug}/`, type: s.name });
  }
  for (const p of corePages) items.push({ title: p.title, desc: p.desc, href: `/${p.slug}/`, type: "Page" });
  items.push({ title: "Today in History", desc: "Events, births, deaths and discoveries for any date.", href: "/today-in-history/", type: "Tool" });
  items.push({ title: "Compare History", desc: "Compare civilizations, people, wars and periods side by side.", href: "/compare/", type: "Tool" });
  items.push({ title: "Knowledge Graph", desc: "Connected people, events, civilizations, places and discoveries.", href: "/ai-discovery/knowledge-graph/", type: "Tool" });
  return items;
}
