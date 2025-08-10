"use client";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/tabs";

export default function FrequencyToggle({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="inline-flex rounded-lg border p-1">
      <button
        className={`px-3 py-1.5 rounded-md text-sm ${value === "level" ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
        onClick={() => onChange("level")}
        aria-pressed={value === "level"}
      >
        Level
      </button>
      <button
        className={`px-3 py-1.5 rounded-md text-sm ${value === "yoy" ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
        onClick={() => onChange("yoy")}
        aria-pressed={value === "yoy"}
      >
        % YoY
      </button>
      <button
        className={`px-3 py-1.5 rounded-md text-sm ${value === "mom" ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
        onClick={() => onChange("mom")}
        aria-pressed={value === "mom"}
      >
        % MoM
      </button>
    </div>
  );
}


