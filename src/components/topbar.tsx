"use client";
import ThemeToggle from "@/components/theme-toggle";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import Link from "next/link";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/50">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open menu"><Menu className="h-4 w-4"/></Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0">
              {/* lazy import sidebar for mobile */}
              <div className="p-4 space-y-2">
                <Link className="block px-3 py-2 rounded-lg hover:bg-muted" href="/indicator/CPIAUCSL">CPI</Link>
                <Link className="block px-3 py-2 rounded-lg hover:bg-muted" href="/indicator/UNRATE">Unemployment</Link>
                <Link className="block px-3 py-2 rounded-lg hover:bg-muted" href="/indicator/GDPC1">GDP</Link>
                <Link className="block px-3 py-2 rounded-lg hover:bg-muted" href="/indicator/FEDFUNDS">Fed Funds</Link>
                <Link className="block px-3 py-2 rounded-lg hover:bg-muted" href="/settings">Settings</Link>
              </div>
            </SheetContent>
          </Sheet>
          <span className="font-semibold">Macro Dashboard</span>
        </div>
        <div className="hidden lg:block font-semibold">Macro Dashboard</div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}


