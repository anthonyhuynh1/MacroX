"use client";
import { AreaChart, Area, ResponsiveContainer } from "recharts";

export default function Sparkline({ data }: { data: { date: string; value: number }[] }) {
  return (
    <div className="h-6 w-20">
      <ResponsiveContainer>
        <AreaChart data={data.slice(-60)}>
          <defs>
            <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.7} />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <Area dataKey="value" stroke="hsl(var(--primary))" fill="url(#spark)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}


