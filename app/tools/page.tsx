import type { Metadata } from "next";
import { ToolCard } from "@/components/tool-card";

export const metadata: Metadata = { title: "Explore tools", description: "Explore LinkForge's planned browser-first file utilities." };
const tools = [
  ["01", "Image Studio", "Resize, crop, rotate, compress, convert and inspect image metadata.", "▧"],
  ["02", "PDF Studio", "Render pages, merge, split, reorder, annotate and export PDFs.", "▤"],
  ["03", "ZIP & Archive", "Create ZIP archives and safely inspect or extract their contents.", "▣", "/tools/zip-archive"],
  ["04", "URL Downloader", "Retrieve direct public file links and permitted public resources.", "↧"],
  ["05", "Audio & Video", "Trim, convert, compress and extract media where the browser can handle it.", "▷"],
  ["06", "AI Enhance", "Optional on-device image and audio enhancement with disclosed model downloads.", "✳"],
  ["07", "QR & Utilities", "QR tools, hashes, batch rename, text and JSON formatting.", "⌘"],
];
export default function ToolsPage() {
  return <section className="page-container interior-page">
    <p className="eyebrow">LINKFORGE TOOLBOX</p><h1 className="interior-title">The right tool<br /><span>for every file.</span></h1>
    <p className="interior-lede">This directory is intentionally transparent: planned tools are marked as planned. Nothing here is presented as working until it has a real implementation and tests.</p>
    <div className="tool-grid directory-grid">{tools.map(([number, title, description, icon, href]) => <ToolCard key={number} number={number} title={title} description={description} icon={icon} href={href} status={href ? "available" : "planned"} />)}</div>
  </section>;
}