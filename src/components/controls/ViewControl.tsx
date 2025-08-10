"use client";
import { Segmented } from "@/components/ui/segmented";
const VIEW_ITEMS = [
  { value: "level", label: "Level" },
  { value: "yoy", label: "% YoY" },
  { value: "mom", label: "% MoM" },
];
export default function ViewControl({ value, onChange }: { value: "level" | "yoy" | "mom"; onChange: (v: any) => void }) {
  return <Segmented aria-label="View mode" value={value} onValueChange={onChange} items={VIEW_ITEMS} />;
}


