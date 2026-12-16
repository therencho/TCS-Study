import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource-variable/source-serif-4";
import "katex/dist/katex.min.css";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Analytics } from "@vercel/analytics/next";
import { authEnabledClient } from "@/lib/authConfig";
import { AccountButton } from "@/components/auth/AccountButton";
import { SyncManager } from "@/components/auth/SyncManager";
import { SyncDot } from "@/components/auth/SyncBadge";
import { AppShell } from "@/components/AppShell";
import { BottomNav, BottomNavSpacer, TopNav } from "@/components/Nav";


export const metadata: Metadata = {
  title: { default: "TCS Study", template: "%s · TCS Study" },
  description: "Short, self-checking practice for Theoretical Computer Science I.",
  applicationName: "TCS Study",
  appleWebApp: { capable: true, title: "TCS Study", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f6f1" },
    { media: "(prefers-color-scheme: dark)", color: "#131312" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const auth = authEnabledClient();
  const page = (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-10 border-b border-line/70 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 md:px-8">
          <Link href="/" className="flex items-center gap-2 font-serif text-lg font-semibold tracking-tight">
            TCS Study
            {auth && <SyncDot />}
          </Link>
          <TopNav />
          <div className="flex min-w-8 items-center justify-end">{auth && <AccountButton />}</div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-5 pb-8 md:px-8 md:pt-8">{children}</main>
      <BottomNavSpacer />
      <BottomNav />
      {auth && <SyncManager />}
      <AppShell />
    </div>
  );
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}>
      <body className="min-h-full">
        {auth ? <ClerkProvider>{page}</ClerkProvider> : page}
        <Analytics />
      </body>
    </html>
  );
}
