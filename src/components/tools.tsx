"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Civilization, Discovery, GlossaryTerm, QuizQuestion, TimelineEvent } from "@/lib/content";

const inputCls = "w-full min-h-[2.9rem] rounded-xl border border-[#C6A15B]/50 bg-[#0B0E13] px-3.5 py-2.5 text-[#F4EEE1] placeholder:text-[#F4EEE1]/65 focus:border-[#E3C888]";

export function TimelineExplorer({ events }: { events: TimelineEvent[] }) {
  const subjects = ["All", ...Array.from(new Set(events.map((e) => e.subject)))];
  const [subject, setSubject] = useState("All");
  const [from, setFrom] = useState(-12000);
  const [to, setTo] = useState(2026);
  const shown = events.filter((e) => (subject === "All" || e.subject === subject) && e.year >= from && e.year <= to);
  return (
    <div>
      <div className="card p-5 grid gap-4 md:grid-cols-3 mb-6">
        <label className="text-sm">Subject
          <select className={inputCls + " mt-1"} value={subject} onChange={(e) => setSubject(e.target.value)}>
            {subjects.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="text-sm">From year (negative = BCE)
          <input type="number" className={inputCls + " mt-1"} value={from} onChange={(e) => setFrom(Number(e.target.value))} />
        </label>
        <label className="text-sm">To year
          <input type="number" className={inputCls + " mt-1"} value={to} onChange={(e) => setTo(Number(e.target.value))} />
        </label>
      </div>
      <p className="text-sm text-[#F4EEE1]/82 mb-4" role="status">{shown.length} of {events.length} events shown.</p>
      <ol className="relative border-l border-[#C6A15B]/30 ml-2">
        {shown.map((t) => (
          <li key={t.slug} className="relative pl-8 pb-6">
            <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full bg-[#C6A15B]" aria-hidden="true" />
            <div className="text-xs uppercase tracking-wider text-[#E3C888]">{t.yearLabel} | {t.subject}</div>
            <h3 className="font-display text-lg mt-1">
              <Link href={`/events/${t.slug}/`} className="hover:text-[#E3C888]">{t.title}</Link>
            </h3>
            <p className="text-sm text-[#F4EEE1]/82">{t.summary}</p>
          </li>
        ))}
      </ol>
      {shown.length === 0 && <p className="text-[#F4EEE1]/82">No events match that range. Widen the years or choose All subjects.</p>}
    </div>
  );
}

export function EraFinder({ civilizations, events }: { civilizations: Civilization[]; events: TimelineEvent[] }) {
  const [year, setYear] = useState(-500);
  const active = civilizations.filter((c) => year >= c.startYear && year <= c.endYear);
  const near = events.filter((e) => Math.abs(e.year - year) <= 300).slice(0, 8);
  const label = year < 0 ? `${Math.abs(year).toLocaleString("en-GB")} BCE` : year === 0 ? "1 BCE / 1 CE" : `${year} CE`;
  return (
    <div className="card p-6">
      <h3 className="font-display text-2xl">What was happening in year X?</h3>
      <p className="text-sm text-[#F4EEE1]/82 mt-2">Enter a year. Negative numbers are BCE: -500 means 500 BCE. There is no year zero in the BCE/CE system.</p>
      <div className="flex flex-wrap items-end gap-3 mt-4">
        <label className="text-sm">Year
          <input type="number" className={inputCls + " mt-1 w-40"} value={year} onChange={(e) => setYear(Number(e.target.value))} />
        </label>
        <input type="range" min={-6000} max={2026} value={Math.max(-6000, Math.min(2026, year))} onChange={(e) => setYear(Number(e.target.value))} className="flex-1 min-w-40 accent-[#C6A15B]" aria-label="Year slider" />
        <span className="chip text-[#E3C888]">{label}</span>
      </div>
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <div>
          <h4 className="font-semibold text-[#E3C888]">Civilizations active then</h4>
          {active.length ? (
            <ul className="mt-2 grid gap-2 text-sm">
              {active.map((c) => <li key={c.slug}><Link className="underline decoration-[#C6A15B]/50 hover:text-[#E3C888]" href={`/civilizations/${c.slug}/`}>{c.name}</Link> <span className="text-[#F4EEE1]/78">({c.period})</span></li>)}
            </ul>
          ) : <p className="text-sm text-[#F4EEE1]/82 mt-2">No profiled civilization spans that exact year in our database.</p>}
        </div>
        <div>
          <h4 className="font-semibold text-[#E3C888]">Timeline events within 300 years</h4>
          {near.length ? (
            <ul className="mt-2 grid gap-2 text-sm">
              {near.map((t) => <li key={t.slug}><span className="text-[#E3C888]">{t.yearLabel}</span>: <Link className="underline decoration-[#C6A15B]/50 hover:text-[#E3C888]" href={`/events/${t.slug}/`}>{t.title}</Link></li>)}
            </ul>
          ) : <p className="text-sm text-[#F4EEE1]/82 mt-2">No timeline events within 300 years of that date.</p>}
        </div>
      </div>
    </div>
  );
}

export function DiscoveryExplorer({ discoveries }: { discoveries: Discovery[] }) {
  const statuses = ["All", ...Array.from(new Set(discoveries.map((d) => d.evidenceStatus)))];
  const [status, setStatus] = useState("All");
  const [q, setQ] = useState("");
  const shown = discoveries.filter((d) =>
    (status === "All" || d.evidenceStatus === status) &&
    (d.title + d.location + d.dek).toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <div className="card p-5 grid gap-4 md:grid-cols-2 mb-6">
        <label className="text-sm">Evidence status
          <select className={inputCls + " mt-1"} value={status} onChange={(e) => setStatus(e.target.value)}>
            {statuses.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="text-sm">Search discoveries
          <input className={inputCls + " mt-1"} placeholder="Try: scrolls, tomb, Egypt" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>
      <p className="text-sm text-[#F4EEE1]/82 mb-4" role="status">{shown.length} of {discoveries.length} discoveries shown.</p>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((d) => (
          <article key={d.slug} className="card p-5">
            <div className="text-[11px] uppercase tracking-wider text-[#E3C888]">{d.evidenceStatus} | {d.yearFound}</div>
            <h3 className="font-display text-xl mt-2"><Link href={`/discoveries/${d.slug}/`} className="hover:text-[#E3C888]">{d.title}</Link></h3>
            <p className="text-sm text-[#F4EEE1]/82 mt-2">{d.dek}</p>
            <p className="text-xs text-[#F4EEE1]/78 mt-3">{d.location}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function GlossarySearch({ terms }: { terms: GlossaryTerm[] }) {
  const [q, setQ] = useState("");
  const shown = terms.filter((t) => (t.term + t.definition).toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <label className="text-sm block max-w-xl">Search {terms.length} terms
        <input className={inputCls + " mt-1"} placeholder="Try: carbon, LiDAR, stratigraphy" value={q} onChange={(e) => setQ(e.target.value)} />
      </label>
      <p className="text-sm text-[#F4EEE1]/82 my-4" role="status">{shown.length} terms shown.</p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((t) => (
          <article key={t.slug} className="card p-5">
            <h3 className="font-display text-lg"><Link href={`/glossary/${t.slug}/`} className="hover:text-[#E3C888]">{t.term}</Link></h3>
            <p className="text-sm text-[#F4EEE1]/82 mt-2">{t.definition}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const answered = Object.keys(picked).length;
  const score = questions.filter((q, i) => picked[i] === q.answer).length;
  return (
    <div>
      <p className="text-sm text-[#F4EEE1]/82 mb-6" role="status">
        Answered {answered} of {questions.length}. {answered === questions.length ? `Final score: ${score} of ${questions.length}.` : `Score so far: ${score}.`}
      </p>
      <ol className="grid gap-6">
        {questions.map((q, i) => (
          <li key={i} className="card p-6">
            <h3 className="font-display text-xl">{i + 1}. {q.q}</h3>
            <div className="grid gap-2 mt-4 sm:grid-cols-2">
              {q.options.map((o, j) => {
                const isPicked = picked[i] === j;
                const revealed = picked[i] !== undefined;
                const cls = revealed && j === q.answer
                  ? "border-emerald-400 bg-emerald-400/10"
                  : revealed && isPicked
                    ? "border-rose-400 bg-rose-400/10"
                    : "border-[#C6A15B]/30 hover:border-[#C6A15B]";
                return (
                  <button key={j} type="button" disabled={revealed} onClick={() => setPicked({ ...picked, [i]: j })}
                    className={`text-left rounded-lg border px-4 py-3 text-sm ${cls}`}>
                    {o}
                  </button>
                );
              })}
            </div>
            {picked[i] !== undefined && (
              <p className="mt-4 text-sm text-[#F4EEE1]/85">
                <strong className={picked[i] === q.answer ? "text-emerald-300" : "text-rose-300"}>
                  {picked[i] === q.answer ? "Correct. " : "Not quite. "}
                </strong>{q.explain}
              </p>
            )}
          </li>
        ))}
      </ol>
      {answered === questions.length && (
        <button type="button" className="btn-gold mt-8" onClick={() => setPicked({})}>Play again</button>
      )}
    </div>
  );
}

export function DateConverter() {
  const [year, setYear] = useState(2560);
  const [era, setEra] = useState<"BCE" | "CE">("BCE");
  const astro = era === "BCE" ? 1 - year : year;
  const yearsAgo = 2026 - astro;
  return (
    <div className="card p-6">
      <h3 className="font-display text-2xl">BCE / CE date helper</h3>
      <p className="text-sm text-[#F4EEE1]/82 mt-2">Convert a historical year to astronomical year numbering and years before 2026. Remember: there is no year zero, 1 BCE is followed by 1 CE.</p>
      <div className="flex flex-wrap gap-3 mt-4 items-end">
        <label className="text-sm">Year
          <input type="number" min={1} className={inputCls + " mt-1 w-36"} value={year} onChange={(e) => setYear(Math.max(1, Number(e.target.value)))} />
        </label>
        <label className="text-sm">Era
          <select className={inputCls + " mt-1 w-28"} value={era} onChange={(e) => setEra(e.target.value as "BCE" | "CE")}>
            <option>BCE</option><option>CE</option>
          </select>
        </label>
      </div>
      <dl className="grid sm:grid-cols-3 gap-4 mt-6 text-sm">
        <div className="rounded-lg border border-[#C6A15B]/25 p-4"><dt className="text-[#F4EEE1]/78">Historical</dt><dd className="font-display text-xl mt-1">{year.toLocaleString("en-GB")} {era}</dd></div>
        <div className="rounded-lg border border-[#C6A15B]/25 p-4"><dt className="text-[#F4EEE1]/78">Astronomical year</dt><dd className="font-display text-xl mt-1">{astro}</dd></div>
        <div className="rounded-lg border border-[#C6A15B]/25 p-4"><dt className="text-[#F4EEE1]/78">Years before 2026</dt><dd className="font-display text-xl mt-1">{yearsAgo.toLocaleString("en-GB")}</dd></div>
      </dl>
    </div>
  );
}

export type SearchItem = { title: string; desc: string; href: string; type: string };

const SYNONYMS: Record<string, string[]> = {
  egypt: ["pharaoh", "pyramid", "nile", "hieroglyph"],
  rome: ["roman", "empire", "caesar", "augustus"],
  ai: ["artificial intelligence", "machine learning", "lidar"],
  scroll: ["scrolls", "manuscript", "papyrus"],
  war: ["wars", "battle", "conflict"],
  king: ["queen", "ruler", "monarch", "emperor"],
  dating: ["carbon", "radiocarbon", "chronology"],
};
function fuzzy(hay: string, needle: string): boolean {
  if (hay.includes(needle)) return true;
  let i = 0;
  for (const ch of hay) { if (ch === needle[i]) i++; if (i === needle.length) return true; }
  return false;
}
export function SiteSearch({ items, initial = "" }: { items: SearchItem[]; initial?: string }) {
  const [q, setQ] = useState(initial);
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("q");
    if (param) setQ(param);
  }, []);
  const [type, setType] = useState("All");
  const types = ["All", ...Array.from(new Set(items.map((i) => i.type)))];
  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return [];
    const terms = [needle, ...(SYNONYMS[needle] || [])];
    return items
      .filter((i) => type === "All" || i.type === type)
      .map((i) => {
        const hay = (i.title + " " + i.desc + " " + i.type).toLowerCase();
        const score = terms.reduce((acc, t) => acc + (hay.includes(t) ? 3 : fuzzy(hay, t) ? 1 : 0), 0);
        return { i, score };
      })
      .filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 40).map((x) => x.i);
  }, [q, items, type]);
  const suggestions = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (needle.length < 2) return [];
    return items.filter((i) => i.title.toLowerCase().includes(needle)).slice(0, 6);
  }, [q, items]);
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-[1fr_220px] max-w-4xl">
        <label className="text-sm">Search articles, events, people, civilizations, periods, places, sources and glossary
          <input className={inputCls + " mt-1 text-base"} placeholder="Try: Egypt, LiDAR, scrolls, Rome" value={q} onChange={(e) => setQ(e.target.value)} autoFocus />
        </label>
        <label className="text-sm">Filter by type
          <select className={inputCls + " mt-1"} value={type} onChange={(e) => setType(e.target.value)}>
            {types.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
      </div>
      {suggestions.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4" aria-label="Suggestions">
          {suggestions.map((s) => <button key={s.href} type="button" className="chip hover:border-[#E3C888]" onClick={() => setQ(s.title)}>{s.title}</button>)}
        </div>
      )}
      {q.trim() && <p className="text-sm text-[#F4EEE1]/82 my-4" role="status">{results.length} result{results.length === 1 ? "" : "s"} for {q}.</p>}
      <div className="grid gap-4 md:grid-cols-2 mt-4">
        {results.map((r) => (
          <article key={r.href} className="card p-5">
            <div className="text-[11px] uppercase tracking-wider text-[#E3C888]">{r.type}</div>
            <h3 className="font-display text-lg mt-1"><Link href={r.href} className="hover:text-[#E3C888]">{r.title}</Link></h3>
            <p className="text-sm text-[#F4EEE1]/82 mt-1">{r.desc}</p>
          </article>
        ))}
      </div>
      {q.trim() && results.length === 0 && <p className="text-[#F4EEE1]/82 mt-4">No matches. Try a shorter word, for example Rome, Maya or dating.</p>}
    </div>
  );
}

export function Assistant({ items, mode = "ask" }: { items: SearchItem[]; mode?: string }) {
  const [q, setQ] = useState("");
  const [answer, setAnswer] = useState<SearchItem[] | null>(null);
  function ask() {
    const words = q.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2);
    const scored = items.map((i) => {
      const hay = (i.title + " " + i.desc).toLowerCase();
      return { i, s: words.reduce((acc, w) => acc + (hay.includes(w) ? 1 : 0), 0) };
    }).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 6).map((x) => x.i);
    setAnswer(scored);
  }
  const top = answer && answer.length ? answer[0] : null;
  return (
    <div className="card p-6">
      <h3 className="font-display text-2xl">{mode === "explain" ? "Explain History" : mode === "research" ? "Research Assistant" : "Ask History AI"}</h3>
      <p className="text-sm text-[#F4EEE1]/82 mt-2">
        Honest status: no AI provider key is connected yet, so answers are structured retrieval over this
        platform&apos;s curated records, with citations to the exact pages used. Nothing is generated or invented.
        When a provider key is configured, the same structure will carry generated synthesis with these citations.
      </p>
      <div className="flex flex-wrap gap-3 mt-4">
        <input className={inputCls + " flex-1 min-w-0 sm:min-w-64"} placeholder="Ask: how does carbon dating work?" value={q}
          onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") ask(); }} aria-label="Your question" />
        <button type="button" className="btn-gold" onClick={ask}>Answer with citations</button>
      </div>
      {answer !== null && (
        top ? (
          <div className="mt-6 grid gap-5">
            <section>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B]">Direct answer, from curated records</h4>
              <p className="mt-2 text-[#F4EEE1]/90 leading-relaxed">{top.desc}</p>
              <p className="text-sm mt-2">Source: <Link href={top.href} className="underline decoration-[#C6A15B]/60 hover:text-[#E3C888]">{top.title}</Link> <span className="text-[#F4EEE1]/78">({top.type})</span></p>
            </section>
            <section>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B]">Evidence and related records</h4>
              <ul className="grid gap-3 mt-3">
                {answer.slice(1).map((r) => (
                  <li key={r.href} className="rounded-lg border border-[#C6A15B]/25 p-4">
                    <div className="text-[11px] uppercase tracking-wider text-[#E3C888]">{r.type}</div>
                    <Link href={r.href} className="font-display text-lg hover:text-[#E3C888]">{r.title}</Link>
                    <p className="text-sm text-[#F4EEE1]/82">{r.desc}</p>
                  </li>
                ))}
              </ul>
            </section>
            <p className="text-xs text-[#F4EEE1]/78">
              Confidence: retrieval match over curated content, not a generated claim. Dates, people and places
              should be verified on the cited pages, where evidence status and uncertainty are labelled.
            </p>
          </div>
        ) : <p className="text-sm text-[#F4EEE1]/82 mt-5">No matching records found. Try different words, for example Egypt, scrolls or dating. The assistant will not invent an answer.</p>
      )}
    </div>
  );
}

// ---------- PRD fold-in tools ----------
import type { Person, Period, Place, SourceRecord, TodayEntry, War } from "@/lib/content";

export function CompareTool({ civilizations, people, wars, periods }: {
  civilizations: Civilization[]; people: Person[]; wars: War[]; periods: Period[];
}) {
  type Row = { label: string; a: string; b: string };
  const civRows = (x: Civilization, y: Civilization): Row[] => [
    { label: "Period", a: x.period, b: y.period },
    { label: "Geography", a: x.region, b: y.region },
    { label: "Background", a: x.summary, b: y.summary },
    { label: "Known for", a: x.knownFor.join(", "), b: y.knownFor.join(", ") },
    { label: "Key sites", a: x.keySites.join(", "), b: y.keySites.join(", ") },
    { label: "Influence and legacy", a: x.legacy, b: y.legacy },
  ];
  const [kind, setKind] = useState<"civilizations" | "people" | "wars" | "periods">("civilizations");
  const [ai, setAi] = useState(0); const [bi, setBi] = useState(1);
  const lists = { civilizations, people, wars, periods } as const;
  const names = (k: typeof kind) => lists[k].map((x) => ("name" in x ? x.name : ""));
  let rows: Row[] = []; let titleA = ""; let titleB = "";
  if (kind === "civilizations") { const x = civilizations[ai % civilizations.length], y = civilizations[bi % civilizations.length]; titleA = x.name; titleB = y.name; rows = civRows(x, y); }
  if (kind === "people") { const x = people[ai % people.length], y = people[bi % people.length]; titleA = x.name; titleB = y.name;
    rows = [{ label: "Dates", a: x.dates, b: y.dates }, { label: "Role", a: x.role, b: y.role }, { label: "Background and achievements", a: x.summary, b: y.summary }, { label: "Impact and legacy", a: x.legacy, b: y.legacy }]; }
  if (kind === "wars") { const x = wars[ai % wars.length], y = wars[bi % wars.length]; titleA = x.name; titleB = y.name;
    rows = [{ label: "Dates", a: x.dates, b: y.dates }, { label: "Sides", a: x.sides, b: y.sides }, { label: "Background", a: x.summary, b: y.summary },
      { label: "Causes", a: x.causes.join("; "), b: y.causes.join("; ") }, { label: "Consequences", a: x.consequences.join("; "), b: y.consequences.join("; ") },
      { label: "Interpretations", a: x.interpretations, b: y.interpretations }]; }
  if (kind === "periods") { const x = periods[ai % periods.length], y = periods[bi % periods.length]; titleA = x.name; titleB = y.name;
    rows = [{ label: "Span", a: x.span, b: y.span }, { label: "Overview", a: x.overview, b: y.overview }, { label: "Geography", a: x.geography, b: y.geography },
      { label: "Culture", a: x.culture, b: y.culture }, { label: "Science and technology", a: x.scienceTech, b: y.scienceTech }]; }
  const sel = (val: number, set: (n: number) => void, label: string) => (
    <label className="text-sm">{label}
      <select className={inputCls + " mt-1"} value={val} onChange={(e) => set(Number(e.target.value))}>
        {names(kind).map((n, i) => <option key={n} value={i}>{n}</option>)}
      </select>
    </label>
  );
  return (
    <div>
      <div className="card p-5 grid gap-4 md:grid-cols-3 mb-6">
        <label className="text-sm">Compare
          <select className={inputCls + " mt-1"} value={kind} onChange={(e) => { setKind(e.target.value as typeof kind); setAi(0); setBi(1); }}>
            <option value="civilizations">Civilizations</option><option value="people">People</option>
            <option value="wars">Wars</option><option value="periods">Periods</option>
          </select>
        </label>
        {sel(ai, setAi, "First")}{sel(bi, setBi, "Second")}
      </div>
      <div className="overflow-x-auto rounded-xl border border-[#C6A15B]/25">
        <table className="w-full text-sm">
          <caption className="text-left p-4 font-display text-xl">{titleA} compared with {titleB}</caption>
          <thead><tr className="bg-[#141922] text-left">
            <th scope="col" className="p-4 w-44 text-[#C6A15B]">Aspect</th>
            <th scope="col" className="p-4">{titleA}</th><th scope="col" className="p-4">{titleB}</th>
          </tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.label} className="border-t border-white/8 align-top">
              <th scope="row" className="p-4 text-left text-[#E3C888] font-semibold">{r.label}</th>
              <td className="p-4 text-[#F4EEE1]/85 leading-relaxed">{r.a}</td>
              <td className="p-4 text-[#F4EEE1]/85 leading-relaxed">{r.b}</td>
            </tr>))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-[#F4EEE1]/78 mt-4">Comparison is built only from curated records on this platform. Similarities and differences should be read from the rows above, with evidence limits in mind.</p>
    </div>
  );
}

export type GraphNode = { id: string; label: string; type: string; href: string };
export type GraphEdge = { from: string; to: string; rel: string };

export function KnowledgeGraph({ nodes, edges }: { nodes: GraphNode[]; edges: GraphEdge[] }) {
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const shown = nodes.filter((n) => n.label.toLowerCase().includes(q.toLowerCase())).slice(0, 60);
  const sel = nodes.find((n) => n.id === selected);
  const rels = sel ? edges.filter((e) => e.from === sel.id || e.to === sel.id) : [];
  const pos = (i: number, total: number) => {
    const angle = (i / Math.max(total, 1)) * Math.PI * 2;
    const ring = i % 3;
    const r = 120 + ring * 85;
    return { x: 400 + r * Math.cos(angle), y: 300 + r * Math.sin(angle) * 0.72 };
  };
  const shownIds = new Set(shown.map((n) => n.id));
  const shownEdges = edges.filter((e) => shownIds.has(e.from) && shownIds.has(e.to));
  const posMap = new Map(shown.map((n, i) => [n.id, pos(i, shown.length)]));
  const color = (t: string) => t === "Civilization" ? "#C6A15B" : t === "Person" ? "#3E7C74" : t === "Discovery" ? "#E3C888" : t === "Place" ? "#9CC4BC" : "#F4EEE1";
  return (
    <div>
      <label className="text-sm block max-w-xl">Search the graph ({nodes.length} entities, {edges.length} relationships)
        <input className={inputCls + " mt-1"} placeholder="Try: Egypt, Rome, scrolls" value={q} onChange={(e) => setQ(e.target.value)} />
      </label>
      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 card p-2 overflow-hidden">
          <svg viewBox="0 0 800 600" className="w-full h-auto" role="img" aria-label="Knowledge graph of historical entities and their relationships">
            {shownEdges.map((e, i) => { const a = posMap.get(e.from)!, b = posMap.get(e.to)!;
              return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#C6A15B" strokeOpacity={sel && (e.from === sel.id || e.to === sel.id) ? 0.9 : 0.22} strokeWidth={sel && (e.from === sel.id || e.to === sel.id) ? 2 : 1} />; })}
            {shown.map((n) => { const p = posMap.get(n.id)!; return (
              <g key={n.id} onClick={() => setSelected(n.id)} className="cursor-pointer">
                <circle cx={p.x} cy={p.y} r={selected === n.id ? 11 : 7} fill={color(n.type)} stroke="#0B0E13" strokeWidth="2" />
                <text x={p.x + 11} y={p.y + 4} fontSize="11" fill="#F4EEE1">{n.label.length > 26 ? n.label.slice(0, 26) + "…" : n.label}</text>
              </g>); })}
          </svg>
        </div>
        <div className="card p-5">
          {sel ? (<>
            <div className="text-[11px] uppercase tracking-wider text-[#E3C888]">{sel.type}</div>
            <h3 className="font-display text-2xl mt-1">{sel.label}</h3>
            <Link href={sel.href} className="btn-gold mt-4 text-sm">Open page</Link>
            <h4 className="font-semibold mt-6 mb-2">Relationships ({rels.length})</h4>
            <ul className="grid gap-2 text-sm">
              {rels.map((e, i) => { const other = nodes.find((n) => n.id === (e.from === sel.id ? e.to : e.from)); if (!other) return null;
                return <li key={i}><span className="text-[#C6A15B]">{e.rel}</span>: <button type="button" className="underline decoration-[#C6A15B]/50" onClick={() => setSelected(other.id)}>{other.label}</button> <span className="text-[#F4EEE1]/78">({other.type})</span></li>; })}
              {rels.length === 0 && <li className="text-[#F4EEE1]/78">No typed relationships recorded yet for this entity.</li>}
            </ul>
          </>) : <p className="text-sm text-[#F4EEE1]/82">Select a node to see its typed relationships and open its page. Gold: civilizations. Green: people. Pale gold: discoveries. Mint: places.</p>}
        </div>
      </div>
      <details className="mt-6">
        <summary className="cursor-pointer text-sm font-semibold text-[#E3C888]">Text alternative: all entities</summary>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 mt-4 text-sm">
          {shown.map((n) => <li key={n.id}><Link className="underline decoration-[#C6A15B]/40" href={n.href}>{n.label}</Link> <span className="text-[#F4EEE1]/78">({n.type})</span></li>)}
        </ul>
      </details>
    </div>
  );
}

export function MapExplorer({ places }: { places: Place[] }) {
  const [selected, setSelected] = useState<Place | null>(null);
  const x = (lng: number) => ((lng + 180) / 360) * 1000;
  const y = (lat: number) => ((90 - lat) / 180) * 500;
  return (
    <div>
      <p className="text-sm text-[#F4EEE1]/82 mb-4">Approximate locations on a schematic world grid. Boundaries and positions are indicative, not survey-grade. Select a marker or use the list below.</p>
      <div className="card p-2 overflow-hidden">
        <svg viewBox="0 0 1000 500" className="w-full h-auto" role="img" aria-label="Schematic world map with historic place markers">
          <rect width="1000" height="500" fill="#12161F" />
          {Array.from({ length: 11 }, (_, i) => <line key={"v" + i} x1={i * 100} y1="0" x2={i * 100} y2="500" stroke="#C6A15B" strokeOpacity="0.12" />)}
          {Array.from({ length: 6 }, (_, i) => <line key={"h" + i} x1="0" y1={i * 100} x2="1000" y2={i * 100} stroke="#C6A15B" strokeOpacity="0.12" />)}
          <line x1="0" y1={y(0)} x2="1000" y2={y(0)} stroke="#3E7C74" strokeOpacity="0.6" strokeDasharray="6 6" />
          <text x="12" y={y(0) - 8} fontSize="13" fill="#9CC4BC">Equator</text>
          {places.map((p) => (
            <g key={p.slug} onClick={() => setSelected(p)} className="cursor-pointer">
              <circle cx={x(p.lng)} cy={y(p.lat)} r={selected?.slug === p.slug ? 10 : 7} fill="#C6A15B" stroke="#0B0E13" strokeWidth="2" />
              <text x={x(p.lng) + 11} y={y(p.lat) + 4} fontSize="13" fill="#F4EEE1">{p.name}</text>
            </g>
          ))}
        </svg>
      </div>
      {selected && (
        <article className="card p-6 mt-6">
          <div className="text-[11px] uppercase tracking-wider text-[#E3C888]">{selected.country} | {selected.period} | approx. {selected.lat.toFixed(1)}, {selected.lng.toFixed(1)}</div>
          <h3 className="font-display text-2xl mt-2">{selected.name}</h3>
          <p className="text-sm text-[#F4EEE1]/80 mt-2 leading-relaxed">{selected.summary}</p>
          <Link href={`/places/${selected.slug}/`} className="btn-gold mt-4 text-sm">Open place guide</Link>
        </article>
      )}
      <h3 className="font-display text-2xl mt-10 mb-4">All places (text alternative)</h3>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
        {places.map((p) => (
          <li key={p.slug} className="card p-4">
            <Link href={`/places/${p.slug}/`} className="font-semibold hover:text-[#E3C888]">{p.name}</Link>
            <span className="block text-[#F4EEE1]/78 mt-1">{p.country} | {p.period}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TodayInHistory({ entries }: { entries: TodayEntry[] }) {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [day, setDay] = useState(now.getDate());
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const shown = entries.filter((e) => e.month === month && e.day === day).sort((a, b) => a.year - b.year);
  const monthEntries = entries.filter((e) => e.month === month).sort((a, b) => a.day - b.day || a.year - b.year);
  return (
    <div>
      <div className="card p-5 flex flex-wrap items-end gap-4">
        <label className="text-sm">Month
          <select className={inputCls + " mt-1 w-44"} value={month} onChange={(e) => setMonth(Number(e.target.value))}>
            {months.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
          </select>
        </label>
        <label className="text-sm">Day
          <input type="number" min={1} max={31} className={inputCls + " mt-1 w-24"} value={day} onChange={(e) => setDay(Math.min(31, Math.max(1, Number(e.target.value))))} />
        </label>
        <button type="button" className="btn-ghost" onClick={() => { setMonth(now.getMonth() + 1); setDay(now.getDate()); }}>Back to today</button>
      </div>
      <h2 className="font-display text-3xl mt-10">{day} {months[month - 1]} in history</h2>
      {shown.length ? (
        <ol className="relative border-l border-[#C6A15B]/30 ml-2 mt-6">
          {shown.map((e, i) => (
            <li key={i} className="relative pl-8 pb-6">
              <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full bg-[#C6A15B]" aria-hidden="true" />
              <div className="text-xs uppercase tracking-wider text-[#E3C888] font-mono2">{e.yearLabel} | {e.type}</div>
              <h3 className="font-display text-xl mt-1">{e.title}</h3>
              <p className="text-sm text-[#F4EEE1]/82 mt-1 leading-relaxed">{e.summary}</p>
            </li>
          ))}
        </ol>
      ) : <p className="text-[#F4EEE1]/82 mt-4">No dated entries in our dataset for {day} {months[month - 1]} yet. That means our records are incomplete for this date, not that nothing happened. Browse {months[month - 1]} below.</p>}
      <h3 className="font-display text-2xl mt-10 mb-4">All recorded {months[month - 1]} entries ({monthEntries.length})</h3>
      <ul className="grid md:grid-cols-2 gap-3 text-sm">
        {monthEntries.map((e, i) => (
          <li key={i} className="card p-4">
            <span className="text-[#E3C888] font-mono2">{e.day} {months[e.month - 1]} {e.yearLabel}</span>
            <span className="block font-semibold mt-1">{e.title}</span>
            <span className="block text-[#F4EEE1]/82 mt-1">{e.summary}</span>
          </li>
        ))}
      </ul>
      <p className="text-xs text-[#F4EEE1]/78 mt-6">Dates use the modern Gregorian calendar as conventionally cited. Pre-1582 dates and calendar conversions can differ by source; anniversaries are shown as commonly recorded.</p>
    </div>
  );
}

export function SourceExplorer({ sources }: { sources: SourceRecord[] }) {
  const types = ["All", ...Array.from(new Set(sources.map((s) => s.type)))];
  const [type, setType] = useState("All");
  const [q, setQ] = useState("");
  const shown = sources.filter((s) => (type === "All" || s.type === type) &&
    (s.title + s.origin + s.language + s.summary + s.holdingInstitution).toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <div className="card p-5 grid gap-4 md:grid-cols-2 mb-6">
        <label className="text-sm">Source type
          <select className={inputCls + " mt-1"} value={type} onChange={(e) => setType(e.target.value)}>
            {types.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label className="text-sm">Search sources
          <input className={inputCls + " mt-1"} placeholder="Try: Egypt, law, manuscript" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>
      <p className="text-sm text-[#F4EEE1]/82 mb-4" role="status">{shown.length} of {sources.length} source records shown.</p>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((s) => (
          <article key={s.slug} className="card p-5">
            <div className="text-[11px] uppercase tracking-wider text-[#E3C888] font-mono2">{s.type} | {s.date} | {s.language}</div>
            <h3 className="font-display text-xl mt-2"><Link href={`/primary-sources/${s.slug}/`} className="hover:text-[#E3C888]">{s.title}</Link></h3>
            <p className="text-sm text-[#F4EEE1]/82 mt-2">{s.summary}</p>
            <p className="text-xs text-[#F4EEE1]/78 mt-3">Origin: {s.origin} | Held: {s.holdingInstitution}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

const LS_KEY = "history-ai-discovery-saved";
export function BookmarkButton({ href, title, type }: { href: string; title: string; type: string }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    try { const list = JSON.parse(localStorage.getItem(LS_KEY) || "[]"); setSaved(list.some((x: { href: string }) => x.href === href)); } catch { /* ignore */ }
  }, [href]);
  function toggle() {
    try {
      const list = JSON.parse(localStorage.getItem(LS_KEY) || "[]") as { href: string; title: string; type: string }[];
      const next = saved ? list.filter((x) => x.href !== href) : [...list, { href, title, type }];
      localStorage.setItem(LS_KEY, JSON.stringify(next)); setSaved(!saved);
    } catch { /* ignore */ }
  }
  return <button type="button" onClick={toggle} aria-pressed={saved} className="btn-ghost text-sm">{saved ? "Saved on this device" : "Bookmark"}</button>;
}

export function SavedList() {
  const [list, setList] = useState<{ href: string; title: string; type: string }[]>([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try { setList(JSON.parse(localStorage.getItem(LS_KEY) || "[]")); } catch { setList([]); }
    setLoaded(true);
  }, []);
  function remove(href: string) {
    const next = list.filter((x) => x.href !== href);
    setList(next); try { localStorage.setItem(LS_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  }
  if (!loaded) return <p className="text-[#F4EEE1]/82">Loading your saved items from this device.</p>;
  if (!list.length) return <p className="text-[#F4EEE1]/82">Nothing saved yet. Use the Bookmark button on any article, civilization, discovery or person page. Saved items stay in this browser; account sync is pending an auth provider.</p>;
  return (
    <ul className="grid gap-3">
      {list.map((x) => (
        <li key={x.href} className="card p-4 flex items-center gap-4">
          <div className="flex-1">
            <span className="text-[11px] uppercase tracking-wider text-[#E3C888]">{x.type}</span>
            <Link href={x.href} className="block font-display text-lg hover:text-[#E3C888]">{x.title}</Link>
          </div>
          <button type="button" className="btn-ghost text-sm" onClick={() => remove(x.href)}>Remove</button>
        </li>
      ))}
    </ul>
  );
}

export function LearningProgress({ slug, modules }: { slug: string; modules: { title: string; desc: string }[] }) {
  const key = `history-ai-discovery-path-${slug}`;
  const [done, setDone] = useState<boolean[]>(modules.map(() => false));
  useEffect(() => {
    try { const saved = JSON.parse(localStorage.getItem(key) || "[]"); if (Array.isArray(saved)) setDone(modules.map((_, i) => Boolean(saved[i]))); } catch { /* ignore */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  function toggle(i: number) {
    const next = done.map((d, j) => (j === i ? !d : d));
    setDone(next); try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* ignore */ }
  }
  const pct = Math.round((done.filter(Boolean).length / Math.max(modules.length, 1)) * 100);
  return (
    <div>
      <div className="flex items-center gap-4 mb-5">
        <div className="flex-1 h-3 rounded-full bg-white/10 overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Path progress">
          <div className="h-full bg-gradient-to-r from-[#3E7C74] to-[#C6A15B] transition-all" style={{ width: `${pct}%` }} />
        </div>
        <span className="text-sm text-[#E3C888] font-mono2">{pct}%</span>
      </div>
      <ol className="grid gap-4">
        {modules.map((m, i) => (
          <li key={m.title} className="card p-5 flex gap-4">
            <input type="checkbox" checked={done[i]} onChange={() => toggle(i)} className="mt-1.5 h-5 w-5 accent-[#C6A15B]"
              aria-label={`Mark module ${i + 1} complete`} />
            <div>
              <h3 className="font-display text-xl">Module {i + 1}: {m.title}</h3>
              <p className="text-sm text-[#F4EEE1]/82 mt-1">{m.desc}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="text-xs text-[#F4EEE1]/78 mt-4">Progress is stored locally in your browser. No account, no accreditation claimed.</p>
    </div>
  );
}
