import Link from "next/link";
import { ThemeControls } from "@/components/theme-controls";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="LinkForge home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-word">linkforge<span>.</span></span>
        </Link>

        <nav className="primary-nav" aria-label="Main navigation">
          <Link href="/tools">Explore tools</Link>
          <a href="/#how-it-works">How it works</a>
          <Link href="/about">About</Link>
        </nav>

        <div className="header-actions">
          <ThemeControls />
        </div>
      </div>
    </header>
  );
}
