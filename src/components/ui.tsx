import Link from "next/link";
import type { Article, Civilization, Discovery, Person, Place, SourceRecord, TimelineEvent, War } from "@/lib/content";

export const categoryLabel: Record<string, { name: string; href: string }> = {
  "ancient-history": { name: "Ancient History", href: "/periods/ancient-history/" },
  "civilizations": { name: "Civilizations", href: "/civilizations/" },
  "archaeology": { name: "Archaeology", href: "/archaeology/" },
  "discoveries": { name: "Discoveries", href: "/discoveries/" },
  "ai-and-history": { name: "AI Discovery", href: "/ai-discovery/" },
  "eras-and-timeline": { name: "Timelines", href: "/timelines/" },
  "people": { name: "People", href: "/people/" },
  "explore": { name: "Explore", href: "/history/" },
};

export function EvidenceBadge({ status }: { status: string }) {
  const color =
    status === "Confirmed" || status === "Verified evidence" ? "border-emerald-400/60 text-emerald-300" :
    status === "Well documented" ? "border-teal-300/60 text-teal-200" :
    status === "Actively researched" || status === "Credible hypothesis" ? "border-amber-300/60 text-amber-200" :
    "border-rose-300/60 text-rose-200";
  return <span className={`chip ${color}`}>Evidence: {status}</span>;
}

export function ArticleCard({ a }: { a: Article }) {
  const cat = categoryLabel[a.category] || { name: a.category, href: "/articles/" };
  return (
    <article className="card p-5 flex flex-col gap-3">
      <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-wider text-[#f0cf7e]">
        <Link href={cat.href}>{cat.name}</Link><span aria-hidden="true">|</span>
        <span>{a.era}</span><span aria-hidden="true">|</span><span>{a.readMins} min read</span>
      </div>
      <h3 className="font-display text-xl leading-snug">
        <Link href={`/articles/${a.slug}/`} className="hover:text-[#f0cf7e]">{a.title}</Link>
      </h3>
      <p className="text-sm text-[#f7f1e3]/75 leading-relaxed">{a.dek}</p>
      <Link href={`/articles/${a.slug}/`} className="mt-auto text-sm font-semibold text-[#f0cf7e]">Read article</Link>
    </article>
  );
}

export function CivilizationCard({ c }: { c: Civilization }) {
  return (
    <article className="card p-5 flex flex-col gap-3">
      <div className="text-[11px] uppercase tracking-wider text-[#f0cf7e] font-mono2">{c.region} | {c.period}</div>
      <h3 className="font-display text-xl">
        <Link href={`/civilizations/${c.slug}/`} className="hover:text-[#f0cf7e]">{c.name}</Link>
      </h3>
      <p className="text-sm text-[#f7f1e3]/75 leading-relaxed">{c.summary}</p>
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {c.knownFor.slice(0, 3).map((k) => <span key={k} className="chip text-[#f7f1e3]/80">{k}</span>)}
      </div>
    </article>
  );
}

export function DiscoveryCard({ d }: { d: Discovery }) {
  return (
    <article className="card card-teal p-5 flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <EvidenceBadge status={d.evidenceStatus} />
        <span className="text-[11px] uppercase tracking-wider text-[#f7f1e3]/60 font-mono2">{d.yearFound} | {d.location}</span>
      </div>
      <h3 className="font-display text-xl leading-snug">
        <Link href={`/discoveries/${d.slug}/`} className="hover:text-[#f0cf7e]">{d.title}</Link>
      </h3>
      <p className="text-sm text-[#f7f1e3]/75 leading-relaxed">{d.dek}</p>
      <Link href={`/discoveries/${d.slug}/`} className="mt-auto text-sm font-semibold text-[#f0cf7e]">Evidence and open questions</Link>
    </article>
  );
}

export function PersonCard({ p }: { p: Person }) {
  return (
    <article className="card card-leaf p-5 flex flex-col gap-2">
      <div className="text-[11px] uppercase tracking-wider text-[#f0cf7e] font-mono2">{p.dates} | {p.role}</div>
      <h3 className="font-display text-xl">
        <Link href={`/people/${p.slug}/`} className="hover:text-[#f0cf7e]">{p.name}</Link>
      </h3>
      <p className="text-sm text-[#f7f1e3]/75 leading-relaxed">{p.summary}</p>
    </article>
  );
}

export function WarCard({ w }: { w: War }) {
  return (
    <article className="card card-rust p-5 flex flex-col gap-2">
      <div className="text-[11px] uppercase tracking-wider text-[#f0cf7e] font-mono2">{w.dates}</div>
      <h3 className="font-display text-xl">
        <Link href={`/wars/${w.slug}/`} className="hover:text-[#f0cf7e]">{w.name}</Link>
      </h3>
      <p className="text-sm text-[#f7f1e3]/75 leading-relaxed">{w.summary}</p>
      <p className="text-xs text-[#f7f1e3]/55 mt-auto">{w.sides}</p>
    </article>
  );
}

export function PlaceCard({ p }: { p: Place }) {
  return (
    <article className="card card-teal p-5 flex flex-col gap-2">
      <div className="text-[11px] uppercase tracking-wider text-[#f0cf7e]">{p.country} | {p.period}</div>
      <h3 className="font-display text-xl">
        <Link href={`/places/${p.slug}/`} className="hover:text-[#f0cf7e]">{p.name}</Link>
      </h3>
      <p className="text-sm text-[#f7f1e3]/75 leading-relaxed">{p.summary}</p>
    </article>
  );
}

export function SourceCard({ s }: { s: SourceRecord }) {
  return (
    <article className="card card-violet p-5 flex flex-col gap-2">
      <div className="text-[11px] uppercase tracking-wider text-[#f0cf7e] font-mono2">{s.type} | {s.date}</div>
      <h3 className="font-display text-xl">
        <Link href={`/primary-sources/${s.slug}/`} className="hover:text-[#f0cf7e]">{s.title}</Link>
      </h3>
      <p className="text-sm text-[#f7f1e3]/75 leading-relaxed">{s.summary}</p>
      <p className="text-xs text-[#f7f1e3]/55 mt-auto">Held: {s.holdingInstitution}</p>
    </article>
  );
}

export function TimelineRow({ t }: { t: TimelineEvent }) {
  return (
    <li className="relative pl-8 pb-6">
      <span className="pulse-dot absolute left-0 top-1.5 h-3 w-3 rounded-full bg-[#c9962e]" aria-hidden="true" />
      <div className="text-xs uppercase tracking-wider text-[#f0cf7e] font-mono2">{t.yearLabel} | {t.subject}</div>
      <h3 className="font-display text-lg mt-1">
        <Link href={`/events/${t.slug}/`} className="hover:text-[#f0cf7e]">{t.title}</Link>
      </h3>
      <p className="text-sm text-[#f7f1e3]/75 leading-relaxed">{t.summary}</p>
    </li>
  );
}

export function SectionHead({ kicker, title, desc }: { kicker: string; title: string; desc?: string }) {
  return (
    <div className="mb-8">
      <div className="eyebrow-rule text-xs font-bold uppercase tracking-[0.24em] text-[#f0cf7e]">{kicker}</div>
      <h2 className="font-display text-4xl md:text-5xl leading-[1.08] mt-3">{title}</h2>
      {desc ? <p className="mt-3 max-w-3xl text-[#f7f1e3]/75 leading-relaxed">{desc}</p> : null}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-[#f7f1e3]/60 mb-6 flex flex-wrap gap-2">
      <Link href="/" className="hover:text-[#f0cf7e]">Home</Link>
      {items.map((i) => (
        <span key={i.label} className="flex gap-2">
          <span aria-hidden="true">/</span>
          {i.href ? <Link href={i.href} className="hover:text-[#f0cf7e]">{i.label}</Link> : <span className="text-[#f7f1e3]/90">{i.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function FaqBlock({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="grid gap-4">
      {faqs.map((f) => (
        <article key={f.q} className="card p-5">
          <h3 className="font-semibold">{f.q}</h3>
          <p className="text-sm text-[#f7f1e3]/80 mt-2 leading-relaxed">{f.a}</p>
        </article>
      ))}
    </div>
  );
}
