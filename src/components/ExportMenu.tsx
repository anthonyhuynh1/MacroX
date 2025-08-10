"use client";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import * as htmlToImage from "html-to-image";

export default function ExportMenu({ data, fileBase, targetId }:{
  data: {date:string; value:number}[]; fileBase: string; targetId: string;
}) {
  const downloadCSV = () => {
    const csv = "date,value\n" + data.map(d=>`${d.date},${d.value}`).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `${fileBase}.csv`; a.click();
    URL.revokeObjectURL(url);
  };
  const downloadPNG = async () => {
    const node = document.getElementById(targetId);
    if (!node) return;
    const dataUrl = await htmlToImage.toPng(node as HTMLElement);
    const a = document.createElement("a"); a.href = dataUrl; a.download = `${fileBase}.png`; a.click();
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button variant="outline" aria-label="Export data and chart">Export</Button></DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={downloadCSV}>Download CSV</DropdownMenuItem>
        <DropdownMenuItem onClick={downloadPNG}>Download PNG</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}


