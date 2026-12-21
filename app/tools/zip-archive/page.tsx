import type { Metadata } from "next";
import Link from "next/link";
import { ZipArchiveStudio } from "@/components/zip-archive-studio";

export const metadata: Metadata = {
  title: "ZIP & Archive Manager",
  description: "Create ZIP archives and inspect or extract selected files locally in your browser.",
};

export default function ZipArchivePage() {
  return <section className="page-container interior-page">
    <Link className="section-link" href="/tools">← All tools</Link>
    <p className="eyebrow" style={{ marginTop: 24 }}>LOCAL FILE TOOL · NO UPLOAD</p>
    <h1 className="interior-title">ZIP & Archive<br /><span>Manager.</span></h1>
    <p className="interior-lede">Create ZIP archives from local files, inspect existing archives, and export selected entries. Processing runs in your browser tab.</p>
    <ZipArchiveStudio />
  </section>;
}
