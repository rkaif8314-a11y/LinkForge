import type { Metadata } from "next";

export const metadata: Metadata = { title: "About", description: "The principles behind LinkForge." };

export default function AboutPage() {
  return <section className="page-container prose-page">
    <p className="eyebrow">WHY LINKFORGE</p>
    <h1 className="interior-title">A useful web<br /><span>without the walls.</span></h1>
    <p className="prose-lede">LinkForge is an open-source file workspace built around a simple belief: everyday file utilities should be accessible, understandable, and respectful of the person using them.</p>
    <div className="principle-grid">
      <article><span>01</span><h2>Free to use</h2><p>No accounts, subscriptions, credits, advertisements or artificial product tiers.</p></article>
      <article><span>02</span><h2>Private by default</h2><p>Local tools process files in the browser. Any future remote processing must be disclosed before it starts.</p></article>
      <article><span>03</span><h2>Honest about limits</h2><p>Compatibility depends on file formats, browser support, device resources, source permissions and hosting limits.</p></article>
      <article><span>04</span><h2>Open to improve</h2><p>Self-hostable code, documented dependencies and contributions from the community.</p></article>
    </div>
  </section>;
}