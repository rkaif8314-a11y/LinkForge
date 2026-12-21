import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function AppShell({ children }: { children: ReactNode }) {
  return <div className="app-frame"><SiteHeader /><main>{children}</main><SiteFooter /></div>;
}