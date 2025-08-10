"use client";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, Area, AreaChart, ReferenceArea } from "recharts";
import { Card } from "@/components/ui/card";

export default function TimeSeriesChart({
  series, unit, filled = true, height = 420, recessions,
}: {
  series: { label: string; data: { date: string; value: number }[]; color?: string }[];
  unit?: string; filled?: boolean; height?: number;
  recessions?: { start: string; end: string }[];
}) {
  const textColor = "hsl(var(--muted-foreground))";
  const gridColor = "hsl(var(--muted))";
  const cardClass = "bg-white dark:bg-transparent dark:card-gradient border dark:border-neutral-800";

  const isDark = typeof document !== "undefined" && document.documentElement.classList.contains("dark");
  const getTooltipStyles = () => {
    return {
      contentStyle: {
        background: `hsl(var(--chart-tooltip))`,
        border: `1px solid hsl(var(--chart-tooltip-border))`,
        color: isDark ? "#fff" : `hsl(var(--foreground))`,
      } as React.CSSProperties,
      labelStyle: {
        color: isDark ? "#fff" : ("inherit" as any),
      } as React.CSSProperties,
    };
  };
  return (
    <Card className={`w-full p-4 ${cardClass}`}>
      <div className="w-full overflow-visible" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          {filled ? (
            <AreaChart data={series[0]?.data} margin={{ top: 12, right: 24, bottom: 8, left: 96 }} style={{ overflow: "visible" }}>
              <defs>
                <linearGradient id="gradOrange" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={`hsl(var(--chart-area-top))`} stopOpacity={0.6} />
                  <stop offset="100%" stopColor={`hsl(var(--chart-area-bottom))`} stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={`hsl(var(--chart-grid))`} />
              <XAxis dataKey="date" tick={{ fill: `hsl(var(--chart-axis))` }} tickFormatter={(d) => d.slice(0, 7)} minTickGap={32} />
              <YAxis
                width={84}
                tickMargin={8}
                tick={{ fill: `hsl(var(--chart-axis))`, fontSize: 12, fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace" }}
                tickFormatter={(v: number) => (unit ? `${v.toLocaleString()}${unit}` : v.toLocaleString())}
              />
              <Tooltip {...getTooltipStyles()} />
              {recessions?.map((r, idx) => (
                <ReferenceArea key={idx} x1={r.start} x2={r.end} y1={0} y2={Infinity} strokeOpacity={0} fill="#888" fillOpacity={0.08} />
              ))}
              {series.map((s, i) => (
                <Area
                  key={s.label}
                  type="monotone"
                  dataKey="value"
                  name={s.label}
                  data={s.data}
                  stroke={s.color || "hsl(var(--primary))"}
                  fill={i === 0 ? "url(#gradOrange)" : "none"}
                  strokeWidth={1.8}
                  dot={false}
                />
              ))}
              <Legend />
            </AreaChart>
          ) : (
            <LineChart data={series[0]?.data} margin={{ top: 12, right: 24, bottom: 8, left: 96 }} style={{ overflow: "visible" }}>
              <CartesianGrid strokeDasharray="3 3" stroke={`hsl(var(--chart-grid))`} />
              <XAxis dataKey="date" tick={{ fill: `hsl(var(--chart-axis))` }} tickFormatter={(d) => d.slice(0, 7)} minTickGap={32} />
              <YAxis
                width={84}
                tickMargin={8}
                tick={{ fill: `hsl(var(--chart-axis))`, fontSize: 12, fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace" }}
                tickFormatter={(v: number) => (unit ? `${v.toLocaleString()}${unit}` : v.toLocaleString())}
              />
              <Tooltip {...getTooltipStyles()} />
              {recessions?.map((r, idx) => (
                <ReferenceArea key={idx} x1={r.start} x2={r.end} y1={0} y2={Infinity} strokeOpacity={0} fill="#888" fillOpacity={0.08} />
              ))}
              {series.map((s) => (
                <Line key={s.label} type="monotone" dataKey="value" name={s.label} data={s.data} stroke={s.color || "hsl(var(--primary))"} dot={false} />
              ))}
              <Legend />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </Card>
  );
}


