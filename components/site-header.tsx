import Link from "next/link";
import { ThemeControls } from "@/components/theme-controls";

export function SiteHeader() {
  return <>
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="LinkForge home">
          <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
          <span className="brand-lockup"><span className="brand-word">LinkForge</span><small>Free · Zero Login · Local-First</small></span>
        </Link>
        <div className="header-actions">
          <Link className="header-tool-link" href="/tools">⌕ <span>Explore tools</span></Link>
          <ThemeControls />
        </div>
      </div>
    </header>
    <nav className="workspace-nav" aria-label="Workspace navigation">
      <div className="workspace-nav-inner">
        <Link className="workspace-tab" href="/">⌂ <span>Home</span></Link>
        <Link className="workspace-tab" href="/tools/zip-archive">▣ <span>ZIP & Archive</span></Link>
        <Link className="workspace-tab" href="/tools">⌘ <span>All tools</span></Link>
        <Link className="workspace-tab" href="/about">ⓘ <span>About</span></Link>
      </div>
    </nav>
  </>;
}
