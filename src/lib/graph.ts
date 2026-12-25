import { civilizations, discoveries, people, places, periods, sources, timeline } from "./content";
import type { GraphEdge, GraphNode } from "@/components/tools";

// Typed relationships derived only from curated records: shared region/period
// overlap, place-to-civilization links declared in data, source topics.
export function buildGraph(): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];
  for (const c of civilizations) nodes.push({ id: `civ:${c.slug}`, label: c.name, type: "Civilization", href: `/civilizations/${c.slug}/` });
  for (const p of people) nodes.push({ id: `person:${p.slug}`, label: p.name, type: "Person", href: `/people/${p.slug}/` });
  for (const d of discoveries) nodes.push({ id: `disc:${d.slug}`, label: d.title, type: "Discovery", href: `/discoveries/${d.slug}/` });
  for (const p of places) nodes.push({ id: `place:${p.slug}`, label: p.name, type: "Place", href: `/places/${p.slug}/` });
  for (const p of periods) nodes.push({ id: `period:${p.slug}`, label: p.name, type: "Period", href: `/periods/${p.slug}/` });
  for (const s of sources) nodes.push({ id: `source:${s.slug}`, label: s.title, type: "Primary Source", href: `/primary-sources/${s.slug}/` });
  for (const t of timeline) nodes.push({ id: `event:${t.slug}`, label: t.title, type: "Event", href: `/events/${t.slug}/` });

  for (const p of places) {
    if (p.relatedCivilization && civilizations.some((c) => c.slug === p.relatedCivilization)) {
      edges.push({ from: `place:${p.slug}`, to: `civ:${p.relatedCivilization}`, rel: "site of" });
    }
  }
  for (const c of civilizations) {
    for (const p of periods) {
      if (c.startYear <= p.endYear && c.endYear >= p.startYear) {
        edges.push({ from: `civ:${c.slug}`, to: `period:${p.slug}`, rel: "active during" });
      }
    }
    for (const t of timeline) {
      if (t.year >= c.startYear && t.year <= c.endYear) {
        edges.push({ from: `event:${t.slug}`, to: `civ:${c.slug}`, rel: "contemporary with" });
      }
    }
  }
  const nameHit = (text: string, name: string) =>
    text.toLowerCase().includes(name.toLowerCase().split(" ").slice(-1)[0].toLowerCase()) && name.length > 4;
  for (const person of people) {
    for (const c of civilizations) {
      if (nameHit(person.summary + person.legacy, c.name) || nameHit(c.summary, person.name)) {
        edges.push({ from: `person:${person.slug}`, to: `civ:${c.slug}`, rel: "connected to" });
      }
    }
    for (const d of discoveries) {
      if (nameHit(d.summary + d.dek, person.name)) {
        edges.push({ from: `person:${person.slug}`, to: `disc:${d.slug}`, rel: "linked to discovery" });
      }
    }
  }
  for (const s of sources) {
    for (const c of civilizations) {
      if (nameHit(s.summary + s.origin, c.name)) {
        edges.push({ from: `source:${s.slug}`, to: `civ:${c.slug}`, rel: "evidence for" });
      }
    }
  }
  const seen = new Set<string>();
  const dedup = edges.filter((e) => {
    const k = `${e.from}|${e.to}|${e.rel}`;
    if (seen.has(k) || e.from === e.to) return false;
    seen.add(k); return true;
  });
  return { nodes, edges: dedup };
}
