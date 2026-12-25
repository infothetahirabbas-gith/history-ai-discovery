import { NextResponse } from "next/server";
import { searchItems } from "@/lib/search-index";
export function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q")?.toLowerCase().trim() || "";
  if (!q) return NextResponse.json({ results: [] });
  const results = searchItems().filter((i) => (i.title + " " + i.desc).toLowerCase().includes(q)).slice(0, 20);
  return NextResponse.json({ results });
}
