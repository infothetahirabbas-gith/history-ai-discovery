"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";

export function LogoMark({ size = 40 }: { size?: number }) {
  // Brand mark v2: monogram H formed by two classical columns with capitals
  // and bases, joined by a timeline arc with era ticks, inside an artefact ring.
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${site.name} logo`}>
      <rect width="64" height="64" rx="14" fill="#0B0E13" />
      <circle cx="32" cy="32" r="27.5" fill="none" stroke="#C6A15B" strokeWidth="2.2" />
      <path d="M13 40 A21 21 0 0 1 51 40" fill="none" stroke="#3E7C74" strokeWidth="1.6" strokeDasharray="2.5 3.5" />
      <g stroke="#E3C888" strokeWidth="3" strokeLinecap="square">
        <path d="M23 20 V45" /><path d="M41 20 V45" />
        <path d="M19.5 20 H26.5" /><path d="M37.5 20 H44.5" />
        <path d="M19.5 45 H26.5" /><path d="M37.5 45 H44.5" />
      </g>
      <path d="M23 32.5 H41" stroke="#C6A15B" strokeWidth="3" />
      <circle cx="32" cy="32.5" r="3.1" fill="#0B0E13" stroke="#E3C888" strokeWidth="1.8" />
      <circle cx="32" cy="10.5" r="2.2" fill="#C6A15B" />
    </svg>
  );
}

export function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark size={compact ? 38 : 44} />
      <span className="leading-tight">
        <span className="font-display block text-[15px] leading-[1.15] text-[#FBF7EC] sm:whitespace-nowrap sm:text-lg xl:text-xl">
          History <span className="text-[#C6A15B]">/</span> AI <span className="block sm:inline">Discovery</span>
        </span>
        <span className="hidden text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#E3C888] md:block">
          {site.brandTagline}
        </span>
      </span>
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setMobile(false); } };
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { document.removeEventListener("keydown", onKey); window.removeEventListener("scroll", onScroll); };
  }, []);
  return (
    <header ref={headerRef} className={`sticky top-0 z-50 border-b border-[#C6A15B]/35 bg-[#0B0E13]/90 backdrop-blur-xl transition-shadow ${scrolled ? "shadow-[0_14px_38px_rgba(0,0,0,.55)]" : "shadow-none"}`}>
      <div className="mx-auto max-w-[90rem] px-4 flex items-center gap-3 min-h-[4.5rem] py-2">
        <Link href="/" className="shrink-0 rounded-lg" aria-label={`${site.name} home`}>
          <BrandLockup compact />
        </Link>
        <nav aria-label="Main" className="ml-auto hidden xl:flex items-center">
          {nav.map((item) => (
            <div key={item.label} className="relative" onMouseEnter={() => setOpen(item.label)} onMouseLeave={() => setOpen(null)}>
              <Link href={item.href} aria-haspopup="true" aria-expanded={open === item.label}
                onFocus={() => setOpen(item.label)}
                className="inline-flex min-h-[2.75rem] items-center px-2 py-2 text-[13px] xl:text-sm font-medium rounded-md text-[#F4EEE1]/92 hover:text-[#E3C888] hover:bg-white/5 whitespace-nowrap">
                {item.label}
              </Link>
              {open === item.label && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[34rem] max-w-[92vw]">
                  <div className="rounded-2xl border border-[#E3C888]/35 bg-gradient-to-b from-[#171C26] to-[#12161F] shadow-[0_30px_60px_rgba(0,0,0,.6)] p-5">
                    <p className="text-xs text-[#F4EEE1]/82 mb-4">{item.desc}</p>
                    <div className={`grid gap-5 ${item.groups.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
                      {item.groups.map((g) => (
                        <div key={g.heading}>
                          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C6A15B] mb-2">{g.heading}</h3>
                          <ul className="grid gap-0.5">
                            {g.links.map((l) => (
                              <li key={l.href + l.label}>
                                <Link href={l.href} className="block rounded-lg px-2.5 py-1.5 text-sm hover:bg-[#C6A15B]/10 hover:text-[#E3C888]" onClick={() => setOpen(null)}>{l.label}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    {item.featured && (
                      <Link href={item.featured.href} onClick={() => setOpen(null)} className="mt-4 block rounded-xl border border-[#C6A15B]/45 bg-gradient-to-r from-[#C6A15B]/16 to-transparent px-4 py-3 hover:border-[#E3C888]">
                        <span className="block text-sm font-semibold text-[#E3C888]">{item.featured.label}</span>
                        <span className="block text-xs text-[#F4EEE1]/82">{item.featured.desc}</span>
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="ml-auto xl:ml-2 flex items-center gap-2 shrink-0">
          <Link href="/ai-discovery/ask/" className="hidden min-h-[2.75rem] items-center rounded-lg bg-gradient-to-r from-[#E3C888] to-[#C6A15B] px-4 py-2 text-sm font-bold text-[#171310] shadow-[0_8px_22px_rgba(198,161,91,.35)] md:inline-flex">Ask History AI</Link>
          <Link href="/search/" aria-label="Search history" className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-full border border-[#C6A15B]/55 px-3.5 py-2 text-sm font-semibold text-[#F4EEE1] hover:bg-[#C6A15B]/15">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E3C888" strokeWidth="2.2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" /><path d="M20 20 L16.5 16.5" />
            </svg>
            <span className="hidden lg:inline">Search</span>
          </Link>
          <Link href="/saved/" className="hidden md:inline-block text-sm text-[#F4EEE1]/85 hover:text-[#E3C888] px-1" title="Guest bookmarks on this device. Account sync pending auth provider.">Saved</Link>
          <button className="xl:hidden min-h-[2.75rem] rounded-md border border-[#C6A15B]/55 px-4 py-2 text-sm font-semibold" aria-label="Open navigation menu" aria-expanded={mobile} onClick={() => setMobile(!mobile)}>Menu</button>
        </div>
      </div>
      {mobile && (
        <nav aria-label="Mobile" className="xl:hidden border-t border-[#C6A15B]/20 bg-[#0B0E13] px-4 py-3 max-h-[80vh] overflow-auto">
          {nav.map((item) => (
            <div key={item.label} className="border-b border-white/5">
              <div className="flex items-center justify-between">
                <Link href={item.href} className="flex min-h-[2.9rem] items-center py-2.5 font-display text-lg text-[#E3C888]" onClick={() => setMobile(false)}>{item.label}</Link>
                <button aria-expanded={mobileOpen === item.label} aria-label={`Expand ${item.label}`}
                  className="min-h-[2.9rem] min-w-[2.9rem] px-3 py-2 text-lg text-[#E3C888]" onClick={() => setMobileOpen(mobileOpen === item.label ? null : item.label)}>
                  {mobileOpen === item.label ? "−" : "+"}
                </button>
              </div>
              {mobileOpen === item.label && (
                <div className="pb-3 grid grid-cols-2 gap-x-4">
                  {item.groups.flatMap((g) => g.links).map((l) => (
                    <Link key={l.href + l.label} href={l.href} className="py-1.5 text-sm text-[#F4EEE1]/85" onClick={() => setMobile(false)}>{l.label}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="flex gap-3 py-4">
            <Link href="/search/" className="btn-ghost" onClick={() => setMobile(false)}>Search</Link>
            <Link href="/saved/" className="btn-ghost" onClick={() => setMobile(false)}>Saved</Link>
          </div>
        </nav>
      )}
    </header>
  );
}

const footCol = (title: string, links: [string, string][]) => (
  <nav aria-label={title}>
    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B] mb-3">{title}</h3>
    <ul className="grid gap-2 text-sm">
      {links.map(([label, href]) => <li key={href + label}><Link className="hover:text-[#E3C888]" href={href}>{label}</Link></li>)}
    </ul>
  </nav>
);

export function Footer() {
  return (
    <footer className="border-t-2 border-[#C6A15B]/40 bg-gradient-to-b from-[#12161F] to-[#07090D] mt-24">
      <div className="mx-auto max-w-[90rem] px-4 py-12 grid gap-10 md:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <BrandLockup />
          <div className="mt-5 h-0.5 w-24 rounded bg-gradient-to-r from-[#C6A15B] to-transparent" aria-hidden="true" />
          <p className="mt-4 font-display text-base text-[#E3C888]">{site.headline}</p>
          <p className="mt-2 text-sm text-[#F4EEE1]/78 leading-relaxed max-w-sm">
            A digital museum, publication, atlas, research library and AI knowledge engine. Independent, not an official authority.
          </p>
          <Link href="/newsletter/" className="btn-ghost mt-5 text-sm">Newsletter status</Link>
        </div>
        {footCol("Explore History", [["Periods", "/periods/"], ["Civilizations", "/civilizations/"], ["Events", "/events/"], ["People", "/people/"], ["Wars & Conflicts", "/wars/"], ["Places", "/places/"], ["Timelines", "/timelines/"]])}
        {footCol("Discover", [["Discoveries", "/discoveries/"], ["Archaeology", "/archaeology/"], ["Mysteries", "/mysteries/"], ["AI Discovery", "/ai-discovery/"], ["Ask History AI", "/ai-discovery/ask/"], ["Knowledge Graph", "/ai-discovery/knowledge-graph/"], ["Today in History", "/today-in-history/"]])}
        {footCol("Research & Learn", [["Research Library", "/research-library/"], ["Primary Sources", "/primary-sources/"], ["Compare History", "/compare/"], ["Learning Paths", "/learning/"], ["Glossary", "/glossary/"], ["Resources", "/resources/"], ["Search", "/search/"]])}
        {footCol("Company & Legal", [["About", "/about/"], ["Editorial Policy", "/editorial-policy/"], ["Research Standards", "/research-standards/"], ["Contact", "/contact/"], ["Privacy Policy", "/privacy-policy/"], ["Terms", "/terms/"], ["Cookie Policy", "/cookie-policy/"], ["Copyright & Attribution", "/copyright/"]])}
      </div>
      <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-[#F4EEE1]/78">
        {site.name} | Working name, final brand to be confirmed | Evidence labelled, uncertainty admitted |{" "}
        <Link href="/accessibility/" className="hover:text-[#E3C888]">Accessibility</Link> |{" "}
        <Link href="/privacy-policy/" className="hover:text-[#E3C888]">Privacy</Link> |{" "}
        <Link href="/terms/" className="hover:text-[#E3C888]">Terms</Link>
      </div>
    </footer>
  );
}
