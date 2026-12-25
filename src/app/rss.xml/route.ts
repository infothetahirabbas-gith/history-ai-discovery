import { articles } from "@/lib/content";
import { site } from "@/lib/site";
export const dynamic = "force-static";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export function GET() {
  const items = articles.map((a) => `    <item><title>${esc(a.title)}</title><link>${site.url}/articles/${a.slug}/</link><guid>${site.url}/articles/${a.slug}/</guid><description>${esc(a.dek)}</description></item>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(site.name)}</title><link>${site.url}/</link><description>${esc(site.description)}</description>\n${items}\n</channel></rss>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml" } });
}
