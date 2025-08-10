"use client";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

export function Segmented({
  value, onValueChange, items, className, "aria-label": ariaLabel,
}: {
  value: string;
  onValueChange: (v: string) => void;
  items: { value: string; label: string }[];
  className?: string;
  "aria-label"?: string;
}) {
  return (
    <ToggleGroup
      type="single"
      value={value}
      onValueChange={(v) => v && onValueChange(v)}
      className={cn("rounded-xl bg-transparent p-1 gap-1", className)}
      aria-label={ariaLabel}
    >
      {items.map((it) => (
        <ToggleGroupItem
          key={it.value}
          value={it.value}
          className={cn(
            "px-3 py-2 rounded-lg border text-sm transition",
            "data-[state=on]:text-black data-[state=on]:shadow",
            "data-[state=on]:bg-[hsl(var(--primary))] data-[state=on]:border-[hsl(var(--primary))]",
            "data-[state=off]:bg-transparent data-[state=off]:border-[hsl(var(--border))]",
            "hover:bg-[hsl(var(--muted))]"
          )}
        >
          {it.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}


