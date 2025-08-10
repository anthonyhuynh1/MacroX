"use client";
import { Segmented } from "@/components/ui/segmented";
const RANGE_ITEMS = [
  { value: "1Y", label: "1Y" },
  { value: "5Y", label: "5Y" },
  { value: "10Y", label: "10Y" },
  { value: "MAX", label: "MAX" },
];
export default function RangeControl({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return <Segmented aria-label="Date range" value={value} onValueChange={onChange} items={RANGE_ITEMS} />;
}


