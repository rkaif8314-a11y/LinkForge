import Link from "next/link";
import { FileDropzone } from "@/components/file-dropzone";
import { ToolCard } from "@/components/tool-card";

const tools = [
  { number: "01", title: "URL Downloader", description: "Fetch direct public file links and sources that explicitly permit downloading.", icon: "↧" },
  { number: "02", title: "Image Studio", description: "Resize, rotate, compress and convert images locally on your device.", icon: "▧" },
  { number: "03", title: "PDF Studio", description: "Merge documents, organise pages and export clean PDF copies.", icon: "▤" },
  { number: "04", title: "ZIP & Archive Manager", description: "Create ZIP archives and inspect or extract selected entries locally.", icon: "▣", href: "/tools/zip-archive", status: "available" as const },
  { number: "05", title: "Audio & Video Studio", description: "Inspect, trim and transform media with clear browser capability limits.", icon: "▷" },
  { number: "06", title: "AI File Assistant", description: "Optional local-first assistance. Core file tools never require an AI API.", icon: "✳" },
];

export default function HomePage() {
  return <>
    <section className="hero-section page-container">
      <div className="hero-copy">
        <div className="hero-badges">
          <span className="hero-badge hero-badge-mint">100% Free · MIT Open Source</span>
          <span className="hero-badge">No Login · Zero Tracking · On-Device Processing</span>
        </div>
        <h1>One link. Every file.<br /><span>Infinite possibilities.</span></h1>
        <p className="hero-description">Bring a local file or a public link into one focused workspace. Your files stay on your device whenever possible — no accounts, no hidden uploads, no artificial paywalls.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#workspace">Open your workspace <span aria-hidden="true">↓</span></a>
          <Link className="button button-quiet" href="/tools">Explore all tools <span aria-hidden="true">↗</span></Link>
        </div>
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
      <div className="section-heading"><div><p className="eyebrow">START WITH A FILE</p><h2>Your files. Your device. Your choice.</h2><p className="section-description">Drop a file to identify its type and see the relevant workspace.</p></div><span className="section-aside">No upload · No sign-up</span></div>
      <FileDropzone />
    </section>
    <section className="page-container tools-section" id="tools">
      <div className="section-heading"><div><p className="eyebrow">ALL STUDIOS & UTILITIES</p><h2>One workspace. Many possibilities.</h2><p className="section-description">Tools appear as available only when their working implementation is in the repository.</p></div><Link className="section-link" href="/tools">View tool directory <span aria-hidden="true">↗</span></Link></div>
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
    <section className="page-container principles-row">
      <article><span>◈</span><h3>Privacy by architecture</h3><p>Local tools process files in your browser. No required cloud storage or telemetry.</p></article>
      <article><span>⚖</span><h3>Honest boundaries</h3><p>Only direct public links and permitted sources. No bypassing logins, DRM or paywalls.</p></article>
      <article><span>⌘</span><h3>Open source</h3><p>Free to inspect, self-host and improve. No subscriptions, ads or surprise charges.</p></article>
    </section>
  </>;
}
