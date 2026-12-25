import type { Metadata } from "next";
import { Suspense } from "react";
import { searchItems } from "@/lib/search-index";
import { SiteSearch } from "@/components/tools";
import { Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = { title: "Search", description: "Search articles, civilizations, discoveries, people, timeline events and glossary terms.", robots: { index: false, follow: true } };

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Search" }]} />
      <div className="hero-band hero-band-violet mb-10"><p className="eyebrow-rule text-xs font-bold uppercase tracking-[0.24em] text-[#E3C888]">Unified Search</p><h1 className="font-display text-5xl md:text-6xl mt-4">Search the past</h1><p className="mt-4 text-[#F4EEE1]/85">Articles, events, people, civilizations, periods, places, sources and glossary, with synonyms and typo tolerance.</p></div>
      <Suspense><SiteSearch items={searchItems()} /></Suspense>
    </div>
  );
}
