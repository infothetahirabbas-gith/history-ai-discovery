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
    status === "Confirmed" || status === "Verified evidence" ? "border-[#3E7C74] text-[#9CC4BC]" :
    status === "Well documented" ? "border-[#3E7C74] text-[#9CC4BC]" :
    status === "Actively researched" || status === "Credible hypothesis" ? "border-[#C6A15B] text-[#E3C888]" :
    "border-[#A85B38] text-[#E0A583]";
  return <span className={`chip ${color}`}>Evidence: {status}</span>;
}

export function CardVisual({ letter, meta, tone = "" }: { letter: string; meta: string; tone?: string }) {
  return (
    <div className={`card-visual ${tone}`} aria-hidden="true">
      <span className="monogram">{letter}</span>
      <span className="visual-meta">{meta}</span>
    </div>
  );
}

export function ArticleCard({ a }: { a: Article }) {
  const cat = categoryLabel[a.category] || { name: a.category, href: "/articles/" };
  return (
    <article className="card p-5 flex flex-col gap-3">
      {a.thumbnail ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={a.thumbnail.src} alt={a.thumbnail.alt} width={1200} height={630} loading="lazy" className="w-full h-auto rounded-lg border border-[#C6A15B]/30" />
      ) : (
        <CardVisual letter={a.title.charAt(0)} meta={a.era} />
      )}
      <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-wider text-[#E3C888]">
        <Link href={cat.href}>{cat.name}</Link><span aria-hidden="true">|</span>
        <span>{a.era}</span><span aria-hidden="true">|</span><span>{a.readMins} min read</span>
      </div>
      <h2 className="font-display text-xl leading-snug">
        <Link href={`/articles/${a.slug}/`} className="card-link hover:text-[#E3C888]">{a.title}</Link>
      </h2>
      <p className="text-sm text-[#F4EEE1]/82 leading-relaxed">{a.dek}</p>
      <Link href={`/articles/${a.slug}/`} aria-label={`Read article: ${a.title}`} className="mt-auto text-sm font-semibold text-[#E3C888]">Read article <span aria-hidden="true">-&gt;</span></Link>
    </article>
  );
}

export function CivilizationCard({ c }: { c: Civilization }) {
  return (
    <article className="card p-5 flex flex-col gap-3">
      <CardVisual letter={c.name.charAt(0)} meta={c.period} />
      <div className="text-[11px] uppercase tracking-wider text-[#E3C888] font-mono2">{c.region} | {c.period}</div>
      <h2 className="font-display text-xl">
        <Link href={`/civilizations/${c.slug}/`} className="card-link hover:text-[#E3C888]">{c.name}</Link>
      </h2>
      <p className="text-sm text-[#F4EEE1]/82 leading-relaxed">{c.summary}</p>
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {c.knownFor.slice(0, 3).map((k) => <span key={k} className="chip text-[#F4EEE1]/80">{k}</span>)}
      </div>
    </article>
  );
}

export function DiscoveryCard({ d }: { d: Discovery }) {
  return (
    <article className="card card-teal p-5 flex flex-col gap-3">
      <CardVisual letter={d.title.charAt(0)} meta={String(d.yearFound)} tone="card-visual-teal" />
      <div className="flex flex-wrap items-center gap-2">
        <EvidenceBadge status={d.evidenceStatus} />
        <span className="text-[11px] uppercase tracking-wider text-[#F4EEE1]/78 font-mono2">{d.yearFound} | {d.location}</span>
      </div>
      <h2 className="font-display text-xl leading-snug">
        <Link href={`/discoveries/${d.slug}/`} className="card-link hover:text-[#E3C888]">{d.title}</Link>
      </h2>
      <p className="text-sm text-[#F4EEE1]/82 leading-relaxed">{d.dek}</p>
      <Link href={`/discoveries/${d.slug}/`} className="mt-auto text-sm font-semibold text-[#E3C888]">Evidence and open questions <span aria-hidden="true">-&gt;</span></Link>
    </article>
  );
}

export function PersonCard({ p }: { p: Person }) {
  return (
    <article className="card p-5 flex flex-col gap-2">
      <CardVisual letter={p.name.charAt(0)} meta={p.role} />
      <div className="text-[11px] uppercase tracking-wider text-[#E3C888] font-mono2">{p.dates} | {p.role}</div>
      <h2 className="font-display text-xl">
        <Link href={`/people/${p.slug}/`} className="card-link hover:text-[#E3C888]">{p.name}</Link>
      </h2>
      <p className="text-sm text-[#F4EEE1]/82 leading-relaxed">{p.summary}</p>
    </article>
  );
}

export function WarCard({ w }: { w: War }) {
  return (
    <article className="card card-rust p-5 flex flex-col gap-2">
      <CardVisual letter={w.name.charAt(0)} meta={w.dates} tone="card-visual-rust" />
      <div className="text-[11px] uppercase tracking-wider text-[#E3C888] font-mono2">{w.dates}</div>
      <h2 className="font-display text-xl">
        <Link href={`/wars/${w.slug}/`} className="card-link hover:text-[#E3C888]">{w.name}</Link>
      </h2>
      <p className="text-sm text-[#F4EEE1]/82 leading-relaxed">{w.summary}</p>
      <p className="text-xs text-[#F4EEE1]/78 mt-auto">{w.sides}</p>
    </article>
  );
}

export function PlaceCard({ p }: { p: Place }) {
  return (
    <article className="card card-teal p-5 flex flex-col gap-2">
      <CardVisual letter={p.name.charAt(0)} meta={p.period} tone="card-visual-teal" />
      <div className="text-[11px] uppercase tracking-wider text-[#E3C888]">{p.country} | {p.period}</div>
      <h2 className="font-display text-xl">
        <Link href={`/places/${p.slug}/`} className="card-link hover:text-[#E3C888]">{p.name}</Link>
      </h2>
      <p className="text-sm text-[#F4EEE1]/82 leading-relaxed">{p.summary}</p>
    </article>
  );
}

export function SourceCard({ s }: { s: SourceRecord }) {
  return (
    <article className="card p-5 flex flex-col gap-2">
      <CardVisual letter={s.title.charAt(0)} meta={s.type} />
      <div className="text-[11px] uppercase tracking-wider text-[#E3C888] font-mono2">{s.type} | {s.date}</div>
      <h2 className="font-display text-xl">
        <Link href={`/primary-sources/${s.slug}/`} className="card-link hover:text-[#E3C888]">{s.title}</Link>
      </h2>
      <p className="text-sm text-[#F4EEE1]/82 leading-relaxed">{s.summary}</p>
      <p className="text-xs text-[#F4EEE1]/78 mt-auto">Held: {s.holdingInstitution}</p>
    </article>
  );
}

export function TimelineRow({ t }: { t: TimelineEvent }) {
  return (
    <li className="relative pl-8 pb-6">
      <span className="pulse-dot absolute left-0 top-1.5 h-3 w-3 rounded-full bg-[#C6A15B]" aria-hidden="true" />
      <div className="text-xs uppercase tracking-wider text-[#E3C888] font-mono2">{t.yearLabel} | {t.subject}</div>
      <h2 className="font-display text-lg mt-1">
        <Link href={`/events/${t.slug}/`} className="hover:text-[#E3C888]">{t.title}</Link>
      </h2>
      <p className="text-sm text-[#F4EEE1]/82 leading-relaxed">{t.summary}</p>
    </li>
  );
}

export function SectionHead({ kicker, title, desc }: { kicker: string; title: string; desc?: string }) {
  return (
    <div className="mb-8">
      <div className="eyebrow-rule text-xs font-bold uppercase tracking-[0.24em] text-[#E3C888]">{kicker}</div>
      <h2 className="font-display text-4xl md:text-5xl leading-[1.08] mt-3">{title}</h2>
      {desc ? <p className="mt-3 max-w-3xl text-[#F4EEE1]/82 leading-relaxed">{desc}</p> : null}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-[#F4EEE1]/78 mb-6 flex flex-wrap gap-2">
      <Link href="/" className="hover:text-[#E3C888]">Home</Link>
      {items.map((i) => (
        <span key={i.label} className="flex gap-2">
          <span aria-hidden="true">/</span>
          {i.href ? <Link href={i.href} className="hover:text-[#E3C888]">{i.label}</Link> : <span className="text-[#F4EEE1]/90">{i.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function FaqBlock({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="grid gap-4">
      {faqs.map((f) => (
        <details key={f.q} className="faq card p-5">
          <summary className="font-semibold flex justify-between gap-4 cursor-pointer" aria-label={`Toggle answer: ${f.q}`}><h3 className="font-semibold inline">{f.q}</h3><span className="faq-plus" aria-hidden="true">+</span></summary>
          <p className="text-sm text-[#F4EEE1]/80 mt-2 leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
