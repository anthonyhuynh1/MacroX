"use client";
import { useEffect, useMemo, useState } from "react";
import TimeSeriesChart from "@/components/TimeSeriesChart";
import RangeControl from "@/components/controls/RangeControl";
import ViewControl from "@/components/controls/ViewControl";
import CompareControl from "@/components/controls/CompareControl";
import TogglePill from "@/components/controls/TogglePill";
import ExportMenu from "@/components/ExportMenu";
import { SERIES, type Obs } from "@/lib/series";
import { yoy, mom, clean } from "@/lib/transform";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import AppShell from "@/components/app-shell";
import { useParams } from "next/navigation";

type View = "level" | "yoy" | "mom";

function computeStartFromToken(latestISO: string, token?: string): string | undefined {
  if (!token || !token.startsWith("$LAST-")) return undefined;
  const months = Number(token.split("-")[1] || 0);
  if (!months) return undefined;
  const [y, m] = latestISO.slice(0, 7).split("-").map(Number);
  const total = y * 12 + (m - 1) - months;
  const ny = Math.floor(total / 12);
  const nm = (total % 12) + 1;
  const mm = String(nm).padStart(2, "0");
  return `${ny}-${mm}-01`;
}

export default function IndicatorPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const meta = SERIES[id as keyof typeof SERIES];
  const [loading, setLoading] = useState(true);
  const [primary, setPrimary] = useState<Obs[]>([]);
  const [comparisons, setComparisons] = useState<string[]>([]);
  const [compareData, setCompareData] = useState<Record<string, Obs[]>>({});
  const [view, setView] = useState<View>("level");
  const [startToken, setStartToken] = useState<string | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      const body = JSON.stringify({ series: [id, ...comparisons] });
      const r = await fetch("/api/fred", { method: "POST", body });
      const j = await r.json();
      if (cancelled) return;
      const map: Record<string, Obs[]> = {};
      for (const res of j.results as { sid: string; observations: Obs[] }[]) {
        map[res.sid] = res.observations;
      }
      setPrimary(map[id] || []);
      const others: Record<string, Obs[]> = {};
      for (const sid of comparisons) others[sid] = map[sid] || [];
      setCompareData(others);
      setLoading(false);
    }
    load();
    return () => { cancelled = true; };
  }, [id, comparisons.join(",")]);

  const latestISO = primary.length ? primary[primary.length - 1].date : undefined;
  const computedStart = computeStartFromToken(latestISO || "", startToken);

  const transformed = useMemo(() => {
    const apply = (data: Obs[]) => {
      let d = data;
      if (computedStart) d = d.filter((o) => o.date >= computedStart);
      if (view === "yoy") d = clean(yoy(d));
      if (view === "mom") d = clean(mom(d));
      return d;
    };
    const seriesArr = [{ label: meta?.name || id, data: apply(primary) }];
    for (const sid of comparisons) {
      seriesArr.push({ label: SERIES[sid as keyof typeof SERIES]?.name || sid, data: apply(compareData[sid] || []) });
    }
    return seriesArr;
  }, [primary, compareData, comparisons.join(","), view, computedStart]);

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="sticky top-16 z-20 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 rounded-xl border p-2 flex flex-wrap items-center gap-2">
          <h1 className="text-sm font-medium mx-2">{meta?.name || id}</h1>
          <RangeControl value={startToken ? startToken.replace("$LAST-", "").replace("12","1Y").replace("60","5Y").replace("120","10Y") : "MAX"} onChange={(v)=>{
            const map: Record<string,string> = { "1Y":"$LAST-12", "5Y":"$LAST-60", "10Y":"$LAST-120", "MAX":"" };
            setStartToken(map[v] || "");
          }} />
          <ViewControl value={view} onChange={(v)=> setView(v as View)} />
          <CompareControl selected={comparisons} onChange={setComparisons} />
          <TogglePill pressed={false} onPressedChange={()=>{}} ariaLabel="Normalize">Normalize</TogglePill>
          <TogglePill pressed={false} onPressedChange={()=>{}} ariaLabel="Dual axis">Dual</TogglePill>
          <TogglePill pressed={false} onPressedChange={()=>{}} ariaLabel="Recessions">Recessions</TogglePill>
          <ExportMenu data={transformed[0]?.data || []} fileBase={id} targetId="chart-root" />
        </div>
        <div id="chart-root">
          {loading ? (
            <Skeleton className="h-[420px] rounded-2xl" />
          ) : (
            <TimeSeriesChart
              series={transformed}
              unit={meta?.unit}
              filled={comparisons.length === 0}
              height={420}
            />
          )}
        </div>
      </div>
    </AppShell>
  );
}


