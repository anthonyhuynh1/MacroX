"use client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function TogglePill({
  pressed, onPressedChange, children, ariaLabel,
}: { pressed: boolean; onPressedChange: (v: boolean) => void; children: React.ReactNode; ariaLabel: string }) {
  return (
    <Button
      variant="outline"
      aria-pressed={pressed}
      aria-label={ariaLabel}
      onClick={() => onPressedChange(!pressed)}
      className={cn(
        "px-3 py-2 rounded-lg text-sm transition border",
        pressed
          ? "bg-[hsl(var(--primary))] text-black border-[hsl(var(--primary))] shadow"
          : "bg-transparent border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))]"
      )}
    >
      {children}
    </Button>
  );
}


