"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, LineChart, TrendingUp, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import Sparkline from "@/components/Sparkline";
import { useEffect, useState } from "react";
import { useSidebarState } from "@/components/useSidebarState";

type Item = { id: string; label: string; icon: any };

const groups: { title: string; items: Item[] }[] = [
  {
    title: "Economic Indicators",
    items: [
      { id: "CPIAUCSL", label: "CPI", icon: LineChart },
      { id: "CPILFESL", label: "Core CPI", icon: LineChart },
      { id: "UNRATE", label: "Unemployment", icon: TrendingUp },
      { id: "PAYEMS", label: "Payrolls", icon: TrendingUp },
      { id: "GDPC1", label: "Real GDP", icon: BarChart3 },
      { id: "INDPRO", label: "Industrial Production", icon: BarChart3 },
      { id: "RSAFS", label: "Retail Sales (Adv)", icon: BarChart3 },
    ],
  },
  {
    title: "Markets",
    items: [
      { id: "FEDFUNDS", label: "Fed Funds", icon: LineChart },
      { id: "DGS2", label: "2Y Treasury", icon: LineChart },
      { id: "DGS10", label: "10Y Treasury", icon: LineChart },
      { id: "SP500", label: "S&P 500", icon: LineChart },
      { id: "VIXCLS", label: "VIX", icon: LineChart },
      { id: "DCOILWTICO", label: "WTI Crude", icon: LineChart },
      { id: "DTWEXBGS", label: "US Dollar (Broad)", icon: LineChart },
    ],
  },
];

type Obs = { date: string; value: number };

export default function Sidebar() {
  const pathname = usePathname();
  const [spark, setSpark] = useState<Record<string, Obs[]>>({});
  const { state, toggle } = useSidebarState();

  useEffect(() => {
    const allIds = groups.flatMap((g) => g.items.map((i) => i.id));
    (async () => {
      try {
        const r = await fetch("/api/fred", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ series: allIds }),
        });
        if (!r.ok) return;
        const j = await r.json();
        const map: Record<string, Obs[]> = {};
        for (const res of j.results as { sid: string; observations: Obs[] }[]) {
          map[res.sid] = res.observations;
        }
        setSpark(map);
      } catch {}
    })();
  }, []);

  return (
    <aside className="hidden lg:flex lg:w-64 lg:flex-col border-r bg-background">
      <div className="p-6 font-semibold text-lg">Macro Dashboard</div>
      <nav className="flex-1 px-2 pb-4 space-y-4">
        {groups.map((group) => {
          const sectionKey = group.title.toLowerCase().includes("market")
            ? "markets"
            : group.title.toLowerCase().includes("international")
            ? "intl"
            : "econ" as const;
          const open = state[sectionKey];
          return (
          <div key={group.title}>
            <button
              className="w-full flex items-center justify-between px-3 py-2 text-xs uppercase tracking-wide text-muted-foreground hover:text-foreground"
              onClick={() => toggle(sectionKey)}
              aria-expanded={open}
              aria-controls={`section-${sectionKey}`}
            >
              <span>{group.title}</span>
              <ChevronDown className={cn("h-4 w-4 transition-transform", open ? "rotate-0" : "-rotate-90")} />
            </button>
            {open && (
            <div id={`section-${sectionKey}`} className="space-y-1">
              {group.items.map((it) => {
                const Icon = it.icon;
                const href = `/indicator/${it.id}`;
                const active = pathname?.startsWith(href);
                const data = spark[it.id] || [];
                return (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      "flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm hover:bg-muted",
                      active && "bg-muted"
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      <span>{it.label}</span>
                    </span>
                    {data.length > 0 && <Sparkline data={data} />}
                  </Link>
                );
              })}
            </div>
            )}
          </div>
          );
        })}
      </nav>
      <div className="p-4 text-xs text-muted-foreground">FRED data • {new Date().getFullYear()}</div>
    </aside>
  );
}

