import { NextResponse } from "next/server";

const BASE = "https://api.stlouisfed.org/fred/series/observations";

type CacheEntry = { ts: number; data: any };
const CACHE = new Map<string, CacheEntry>();
const TEN_MIN = 10 * 60 * 1000;

export async function POST(req: Request) {
  const { series, start, end, view } = (await req.json()) as {
    series: string[]; start?: string; end?: string; view?: "level" | "yoy" | "mom";
  };
  const apiKey = process.env.FRED_API_KEY || "";
  if (!apiKey || !Array.isArray(series) || series.length === 0)
    return NextResponse.json({ error: "Bad request" }, { status: 400 });

  const fetchOne = async (sid: string) => {
    const cacheKey = `${sid}|${start || ""}|${end || ""}`;
    const hit = CACHE.get(cacheKey);
    const now = Date.now();
    if (hit && now - hit.ts < TEN_MIN) return hit.data;

    const url = new URL(BASE);
    url.searchParams.set("series_id", sid);
    url.searchParams.set("api_key", apiKey);
    url.searchParams.set("file_type", "json");
    if (start) url.searchParams.set("observation_start", start);
    if (end) url.searchParams.set("observation_end", end);
    const r = await fetch(url.toString(), { cache: "no-store" });
    if (!r.ok) return { sid, observations: [] as any[] };
    const j = await r.json();
    const obs = (j.observations || [])
      .filter((o: any) => o.value !== ".")
      .map((o: any) => ({ date: o.date, value: Number(o.value) }));
    const data = { sid, observations: obs };
    CACHE.set(cacheKey, { ts: now, data });
    return data;
  };

  const results = await Promise.all(series.map(fetchOne));
  return NextResponse.json({ results, view: view || "level" });
}


