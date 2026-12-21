import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { ThemeProvider } from "@/app/providers";
import { AppShell } from "@/components/app-shell";

export const metadata: Metadata = {
  title: { default: "LinkForge — One link. Every file.", template: "%s · LinkForge" },
  description: "A free, open-source, privacy-first workspace for permitted downloads and browser-based file tools.",
  applicationName: "LinkForge",
  metadataBase: new URL("https://github.com/rkaif8314-a11y/LinkForge"),
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0B1437" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" suppressHydrationWarning><body><ThemeProvider><AppShell>{children}</AppShell></ThemeProvider></body></html>;
}