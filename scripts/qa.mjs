// QA over the production build output (.next/server/app HTML) and sitemap.
// Usage: npm run build && node scripts/qa.mjs
import { readdirSync, readFileSync, statSync, existsSync } from "fs";
import { join } from "path";

const root = ".next/server/app";
if (!existsSync(root)) { console.error("No build found. Run npm run build first."); process.exit(1); }
const htmlFiles = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith(".html")) htmlFiles.push(p);
  }
})(root);

const routeOf = (file) => {
  let r = file.slice(root.length).replace(/\.html$/, "");
  if (r.endsWith("/index")) r = r.slice(0, -6);
  if (r === "") r = "/";
  return r.endsWith("/") ? r : r + "/";
};
const routes = new Set(htmlFiles.map(routeOf));
const titles = new Map();
let emDash = 0, altMissing = 0, broken = new Set(), h1Issues = [];
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const route = routeOf(file);
  emDash += (html.match(/\u2014/g) || []).length;
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
  if (!titles.has(title)) titles.set(title, []);
  titles.get(title).push(route);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1 && !route.includes("_not-found")) h1Issues.push(`${route}: ${h1} h1`);
  for (const img of html.match(/<img[^>]*>/g) || []) {
    if (!/alt="[^"]+"/.test(img)) altMissing++;
  }
  for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    let href = m[1];
    if (href.startsWith("/_next") || /\.(png|ico|svg|xml|webmanifest|txt)$/.test(href)) continue;
    if (!href.endsWith("/")) href += "/";
    if (!routes.has(href)) broken.add(href);
  }
}
const dupTitles = [...titles.entries()].filter(([, r]) => r.length > 1);
console.log(JSON.stringify({
  htmlPages: htmlFiles.length,
  uniqueTitles: titles.size,
  duplicateTitleGroups: dupTitles.length,
  duplicateExamples: dupTitles.slice(0, 5),
  emDashCount: emDash,
  imagesMissingAlt: altMissing,
  brokenInternalLinks: [...broken],
  h1Issues: h1Issues.slice(0, 10),
}, null, 1));
