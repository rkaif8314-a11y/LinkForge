import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy", description: "How LinkForge is designed to handle files and data." };

export default function PrivacyPage() {
  return <section className="page-container prose-page">
    <p className="eyebrow">PRIVACY BY DESIGN</p>
    <h1 className="interior-title">Your files are<br /><span>yours to keep.</span></h1>
    <p className="prose-lede">LinkForge is being designed for local-first file processing. This page describes the current application shell, not a blanket guarantee for every future feature.</p>
    <div className="privacy-content">
      <h2>Current file intake</h2><p>The current intake experience reads the file name, browser-provided MIME type and size in your browser tab. It does not upload, convert, modify, or inspect the file contents.</p>
      <h2>Local tools</h2><p>When a local tool is implemented, its processing path must keep file bytes on your device. If a feature ever needs a server or external provider, the interface must explain what data is sent and ask you to start that action explicitly.</p>
      <h2>Storage</h2><p>The current app does not require an account or server-side file storage. Theme preferences may be saved in your browser&apos;s local storage.</p>
      <h2>Downloads and third-party sources</h2><p>Fetching a public URL may contact the source website. A future server-assisted fetch will identify when the file passes through LinkForge infrastructure before the user starts it. Never use LinkForge to bypass access controls or platform restrictions.</p>
      <h2>Project status</h2><p>LinkForge is under active development. This page must be updated whenever the application adds network calls, persistent storage, or third-party processing. Review the source code and release notes for the exact behavior of each version.</p>
    </div>
  </section>;
}
