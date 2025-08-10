"use client";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Command, CommandInput, CommandItem, CommandList, CommandGroup, CommandEmpty } from "@/components/ui/command";
import { Badge } from "@/components/ui/badge";
import { SERIES } from "@/lib/series";

export default function CompareControl({
  selected, onChange,
}: { selected: string[]; onChange: (ids: string[]) => void }) {
  const [open, setOpen] = useState(false);
  const items = useMemo(() => Object.entries(SERIES).map(([id, meta]) => ({ id, label: meta.name })), []);
  const remove = (id: string) => onChange(selected.filter((s) => s !== id));
  return (
    <div className="flex items-center gap-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" aria-label="Compare series">Compare {selected.length ? `(${selected.length})` : ""}</Button>
        </PopoverTrigger>
        <PopoverContent className="p-0 w-80">
          <Command>
            <CommandInput placeholder="Search indicators…" />
            <CommandList>
              <CommandEmpty>No match.</CommandEmpty>
              <CommandGroup>
                {items.map((it) => (
                  <CommandItem
                    key={it.id}
                    value={`${it.id} ${it.label}`}
                    onSelect={() => {
                      onChange(selected.includes(it.id) ? selected.filter((s) => s !== it.id) : [...selected, it.id]);
                    }}
                  >
                    <span className="text-xs text-muted-foreground mr-2">{it.id}</span>
                    {it.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      <div className="flex flex-wrap gap-1">
        {selected.map((id) => (
          <Badge key={id} variant="secondary" className="cursor-pointer" onClick={() => remove(id)} aria-label={`Remove ${id}`}>
            {id} ✕
          </Badge>
        ))}
      </div>
    </div>
  );
}


