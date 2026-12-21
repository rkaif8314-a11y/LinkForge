import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link className="footer-brand" href="/">linkforge<span>.</span></Link>
          <p>Useful file tools. No account. No nonsense.</p>
        </div>
        <div className="footer-links">
          <Link href="/tools">Tools</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/about">About</Link>
          <a href="https://github.com/rkaif8314-a11y/LinkForge" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
        <small>Open source · Built for the web · © {new Date().getFullYear()} LinkForge contributors</small>
      </div>
    </footer>
  );
}
