import Link from "next/link";

export default function NotFound() {
  return <section className="page-container not-found-page">
    <p className="eyebrow">404 · LOST IN THE FOLDERS</p>
    <h1>That page<br /><span>isn&apos;t here.</span></h1>
    <p>Nothing was downloaded or changed. Let&apos;s get you back to the workspace.</p>
    <Link className="button button-primary" href="/">Back to LinkForge <span aria-hidden="true">↗</span></Link>
  </section>;
}
