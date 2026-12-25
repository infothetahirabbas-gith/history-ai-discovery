"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";

export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${site.name} logo`}>
      <circle cx="32" cy="32" r="29" fill="none" stroke="#c9962e" strokeWidth="3" />
      <circle cx="32" cy="32" r="21" fill="none" stroke="#c9962e" strokeWidth="1.4" strokeDasharray="3 4" />
      <path d="M20 44 L32 18 L44 44 Z" fill="none" stroke="#f0cf7e" strokeWidth="3" strokeLinejoin="round" />
      <path d="M25.5 35 H38.5" stroke="#f0cf7e" strokeWidth="2.4" />
      <circle cx="32" cy="12" r="3" fill="#1f7a72" />
    </svg>
  );
}

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setMobile(false); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-[#f0cf7e]/30 bg-[#070b14]/82 backdrop-blur-xl shadow-[0_10px_36px_rgba(0,0,0,.5)]">
      <div className="mx-auto max-w-[90rem] px-4 flex items-center gap-3 h-16">
        <Link href="/" className="flex items-center gap-3 shrink-0" aria-label={`${site.name} home`}>
          <LogoMark size={38} />
          <span className="leading-tight hidden sm:block">
            <span className="font-display text-base xl:text-lg block whitespace-nowrap">{site.name}</span>
            <span className="text-[9px] uppercase tracking-[0.16em] text-[#c9962e] hidden xl:block">{site.tagline}</span>
          </span>
        </Link>
        <nav aria-label="Main" className="ml-auto hidden xl:flex items-center">
          {nav.map((item) => (
            <div key={item.label} className="relative" onMouseEnter={() => setOpen(item.label)} onMouseLeave={() => setOpen(null)}>
              <Link href={item.href} aria-haspopup="true" aria-expanded={open === item.label}
                onFocus={() => setOpen(item.label)}
                className="px-2 py-2 text-[13px] xl:text-sm font-medium rounded-md hover:text-[#f0cf7e] hover:bg-white/5 whitespace-nowrap">
                {item.label}
              </Link>
              {open === item.label && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[34rem] max-w-[92vw]">
                  <div className="rounded-2xl border border-[#f0cf7e]/35 bg-gradient-to-b from-[#16233d] to-[#0a1120] shadow-[0_30px_60px_rgba(0,0,0,.6)] p-5">
                    <p className="text-xs text-[#f7f1e3]/70 mb-4">{item.desc}</p>
                    <div className={`grid gap-5 ${item.groups.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
                      {item.groups.map((g) => (
                        <div key={g.heading}>
                          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c9962e] mb-2">{g.heading}</h3>
                          <ul className="grid gap-0.5">
                            {g.links.map((l) => (
                              <li key={l.href + l.label}>
                                <Link href={l.href} className="block rounded-lg px-2.5 py-1.5 text-sm hover:bg-[#c9962e]/10 hover:text-[#f0cf7e]" onClick={() => setOpen(null)}>{l.label}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    {item.featured && (
                      <Link href={item.featured.href} onClick={() => setOpen(null)} className="mt-4 block rounded-lg border border-[#c9962e]/35 bg-[#c9962e]/10 px-4 py-3">
                        <span className="block text-sm font-semibold text-[#f0cf7e]">{item.featured.label}</span>
                        <span className="block text-xs text-[#f7f1e3]/70">{item.featured.desc}</span>
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="ml-auto xl:ml-2 flex items-center gap-2 shrink-0">
          <Link href="/ai-discovery/ask/" className="hidden md:inline-block rounded-lg bg-gradient-to-r from-[#f0cf7e] to-[#c9962e] text-[#070b14] text-sm font-bold px-3 py-2">Ask AI</Link>
          <Link href="/search/" aria-label="Search" className="rounded-full border border-[#c9962e]/40 p-2 hover:bg-[#c9962e]/15">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f0cf7e" strokeWidth="2.2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" /><path d="M20 20 L16.5 16.5" />
            </svg>
          </Link>
          <Link href="/saved/" className="hidden md:inline-block text-sm text-[#f7f1e3]/85 hover:text-[#f0cf7e] px-1" title="Guest bookmarks on this device. Account sync pending auth provider.">Saved</Link>
          <button className="xl:hidden rounded-md border border-[#c9962e]/40 px-3 py-2 text-sm" aria-expanded={mobile} onClick={() => setMobile(!mobile)}>Menu</button>
        </div>
      </div>
      {mobile && (
        <nav aria-label="Mobile" className="xl:hidden border-t border-[#c9962e]/20 bg-[#070b14] px-4 py-3 max-h-[80vh] overflow-auto">
          {nav.map((item) => (
            <div key={item.label} className="border-b border-white/5">
              <div className="flex items-center justify-between">
                <Link href={item.href} className="py-2.5 font-display text-lg text-[#f0cf7e]" onClick={() => setMobile(false)}>{item.label}</Link>
                <button aria-expanded={mobileOpen === item.label} aria-label={`Expand ${item.label}`}
                  className="px-3 py-2 text-[#c9962e]" onClick={() => setMobileOpen(mobileOpen === item.label ? null : item.label)}>
                  {mobileOpen === item.label ? "−" : "+"}
                </button>
              </div>
              {mobileOpen === item.label && (
                <div className="pb-3 grid grid-cols-2 gap-x-4">
                  {item.groups.flatMap((g) => g.links).map((l) => (
                    <Link key={l.href + l.label} href={l.href} className="py-1.5 text-sm text-[#f7f1e3]/85" onClick={() => setMobile(false)}>{l.label}</Link>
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
    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#c9962e] mb-3">{title}</h3>
    <ul className="grid gap-2 text-sm">
      {links.map(([label, href]) => <li key={href + label}><Link className="hover:text-[#f0cf7e]" href={href}>{label}</Link></li>)}
    </ul>
  </nav>
);

export function Footer() {
  return (
    <footer className="border-t-2 border-[#c9962e]/40 bg-gradient-to-b from-[#0a1120] to-[#04060c] mt-24">
      <div className="mx-auto max-w-[90rem] px-4 py-12 grid gap-10 md:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3"><LogoMark size={36} /><span className="font-display text-lg">{site.name}</span></div>
          <p className="mt-4 text-sm text-[#f7f1e3]/70 leading-relaxed max-w-sm">{site.headline}</p>
          <p className="mt-2 text-sm text-[#f7f1e3]/60 leading-relaxed max-w-sm">
            A digital museum, publication, atlas, research library and AI knowledge engine. Independent, not an official authority.
          </p>
          <Link href="/newsletter/" className="btn-ghost mt-5 text-sm">Newsletter status</Link>
        </div>
        {footCol("Explore History", [["Periods", "/periods/"], ["Civilizations", "/civilizations/"], ["Events", "/events/"], ["People", "/people/"], ["Wars & Conflicts", "/wars/"], ["Places", "/places/"], ["Timelines", "/timelines/"]])}
        {footCol("Discover", [["Discoveries", "/discoveries/"], ["Archaeology", "/archaeology/"], ["Mysteries", "/mysteries/"], ["AI Discovery", "/ai-discovery/"], ["Ask History AI", "/ai-discovery/ask/"], ["Knowledge Graph", "/ai-discovery/knowledge-graph/"], ["Today in History", "/today-in-history/"]])}
        {footCol("Research & Learn", [["Research Library", "/research-library/"], ["Primary Sources", "/primary-sources/"], ["Compare History", "/compare/"], ["Learning Paths", "/learning/"], ["Glossary", "/glossary/"], ["Resources", "/resources/"], ["Search", "/search/"]])}
        {footCol("Company & Legal", [["About", "/about/"], ["Editorial Policy", "/editorial-policy/"], ["Research Standards", "/research-standards/"], ["Contact", "/contact/"], ["Privacy Policy", "/privacy-policy/"], ["Terms", "/terms/"], ["Cookie Policy", "/cookie-policy/"], ["Copyright & Attribution", "/copyright/"]])}
      </div>
      <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-[#f7f1e3]/50">
        {site.name} | Working name, final brand to be confirmed | Evidence labelled, uncertainty admitted |{" "}
        <Link href="/accessibility/" className="hover:text-[#f0cf7e]">Accessibility</Link> |{" "}
        <Link href="/privacy-policy/" className="hover:text-[#f0cf7e]">Privacy</Link> |{" "}
        <Link href="/terms/" className="hover:text-[#f0cf7e]">Terms</Link>
      </div>
    </footer>
  );
}
