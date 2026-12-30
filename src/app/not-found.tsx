import Link from "next/link";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Page Not Found", description: "This page does not exist in the History / AI Discovery archive. Try search, the timeline or the homepage instead.", robots: { index: false, follow: true } };
export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center"><div className="hero-band hero-band-rust">
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#C6A15B]">404</p>
      <h1 className="font-display text-5xl mt-4">This layer is empty</h1>
      <p className="mt-5 text-[#F4EEE1]/82">Archaeologists call a layer with nothing in it sterile. This page is one of those. Try the timeline or search instead.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-gold">Home</Link>
        <Link href="/search/" className="btn-ghost">Search</Link>
        <Link href="/timelines/" className="btn-ghost">Timeline</Link>
      </div>
    </div></div>
  );
}
