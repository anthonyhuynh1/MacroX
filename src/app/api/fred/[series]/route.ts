import { NextResponse } from "next/server";
const BASE = "https://api.stlouisfed.org/fred/series/observations";

export async function GET(_: Request, { params }: { params: { series: string } }) {
  const apiKey = process.env.FRED_API_KEY || "";
  if (!apiKey) return NextResponse.json({ error: "Missing FRED_API_KEY" }, { status: 500 });

  const url = new URL(BASE);
  url.searchParams.set("series_id", params.series);
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("file_type", "json");
  url.searchParams.set("observation_start", "2000-01-01");

  const r = await fetch(url.toString(), { cache: "no-store" });
  if (!r.ok) return NextResponse.json({ error: "FRED error" }, { status: 502 });

  const data = await r.json();
  const observations = (data.observations || [])
    .filter((o: any) => o.value !== ".")
    .map((o: any) => ({ date: o.date, value: Number(o.value) }));

  return NextResponse.json({ series: params.series, observations });
}


