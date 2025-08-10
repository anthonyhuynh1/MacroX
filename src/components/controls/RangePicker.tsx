"use client";
import { Button } from "@/components/ui/button";

const ranges = [
  { k: "1Y", m: 12 },
  { k: "5Y", m: 60 },
  { k: "10Y", m: 120 },
  { k: "MAX", m: 0 },
];

export default function RangePicker({ onPick }: { onPick: (start?: string) => void }) {
  return (
    <div className="flex gap-2">
      {ranges.map((r) => (
        <Button key={r.k} variant="outline" onClick={() => onPick(r.m ? `$LAST-${r.m}` : undefined)}>
          {r.k}
        </Button>
      ))}
    </div>
  );
}


