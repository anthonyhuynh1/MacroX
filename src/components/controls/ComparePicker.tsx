"use client";
import { SERIES } from "@/lib/series";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function ComparePicker({ selected, onChange }: {
  selected: string[]; onChange: (ids: string[]) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild><Button variant="outline">Compare</Button></DropdownMenuTrigger>
      <DropdownMenuContent className="w-72 max-h-80 overflow-auto">
        {Object.entries(SERIES).map(([id, meta]) => (
          <DropdownMenuItem key={id} onSelect={(e)=>e.preventDefault()}>
            <label className="flex items-center gap-2 text-sm w-full">
              <input
                type="checkbox"
                checked={selected.includes(id)}
                onChange={(e) => {
                  const next = e.target.checked ? [...selected, id] : selected.filter((s) => s !== id);
                  onChange(next);
                }}
                aria-label={`Compare ${meta.name}`}
              />
              <span>{meta.name}</span>
            </label>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}


