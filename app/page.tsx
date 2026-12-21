import Link from "next/link";
import { FileDropzone } from "@/components/file-dropzone";
import { ToolCard } from "@/components/tool-card";

const tools = [
  { number: "01", title: "Image Studio", description: "Resize, crop, compress and convert images while keeping originals untouched.", icon: "▧" },
  { number: "02", title: "PDF Studio", description: "Organise pages, merge documents, add annotations and export clean copies.", icon: "▤" },
  { number: "03", title: "ZIP & Archive", description: "Create ZIP files and inspect or extract selected entries locally.", icon: "▣", href: "/tools/zip-archive", status: "available" as const },
  { number: "04", title: "URL Downloader", description: "Fetch direct public file links and sources that permit downloading.", icon: "↧" },
  { number: "05", title: "Audio & Video", description: "Trim, convert, compress and extract media with clear device limits.", icon: "▷" },
  { number: "06", title: "AI Enhance", description: "Optional on-device enhancement, only when a suitable model is available.", icon: "✳" },
];

export default function HomePage() {
  return <>
    <section className="hero-section page-container">
      <div className="hero-copy">
        <div className="hero-kicker"><span className="pulse-dot" /> THE OPEN FILE WORKSPACE</div>
        <h1>Every file has<br /><span>a way forward.</span></h1>
        <p className="hero-description">Download what you have the right to use. Transform what you already have. One calm, capable workspace — free and open source.</p>
        <div className="hero-actions"><a className="button button-primary" href="#workspace">Open your workspace <span aria-hidden="true">↓</span></a><Link className="button button-quiet" href="/tools">Explore tools <span aria-hidden="true">↗</span></Link></div>
        <div className="trust-row"><span><i aria-hidden="true">✓</i> No account</span><span><i aria-hidden="true">✓</i> Local-first</span><span><i aria-hidden="true">✓</i> Open source</span></div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-glow" />
        <div className="art-panel panel-back"><span>PDF</span><b>▤</b></div>
        <div className="art-panel panel-left"><span>IMAGE</span><b>▧</b></div>
        <div className="art-panel panel-front"><span>YOUR FILES</span><b>✳</b><small>One workspace</small></div>
        <div className="art-spark spark-one">✦</div><div className="art-spark spark-two">·</div>
      </div>
    </section>
    <section className="page-container workspace-section" id="workspace">
      <div className="section-heading"><div><p className="eyebrow">START WITH A FILE</p><h2>Your files. Your device. Your choice.</h2></div><span className="section-aside">No upload · No sign-up</span></div>
      <FileDropzone />
    </section>
    <section className="page-container tools-section" id="tools">
      <div className="section-heading"><div><p className="eyebrow">THE TOOLBOX</p><h2>One workspace. Many possibilities.</h2><p className="section-description">Each tool gets its own focused workspace. New capabilities appear only when they are genuinely working.</p></div><Link className="section-link" href="/tools">View roadmap <span aria-hidden="true">↗</span></Link></div>
      <div className="tool-grid">{tools.map((tool) => <ToolCard key={tool.number} {...tool} />)}</div>
    </section>
    <section className="how-section" id="how-it-works"><div className="page-container how-inner">
      <div><p className="eyebrow">BUILT AROUND TRUST</p><h2>Simple by design.<br /><span>Private by default.</span></h2></div>
      <div className="how-points">
        <article><span>01</span><div><h3>Bring a file or link</h3><p>Use a local file, or a public resource that you are allowed to download.</p></div></article>
        <article><span>02</span><div><h3>Choose the right tool</h3><p>Clear inputs, understandable options, honest limits and no hidden processing.</p></div></article>
        <article><span>03</span><div><h3>Keep the result</h3><p>Download a new output. Your original stays unchanged.</p></div></article>
      </div>
    </div></section>
  </>;
}