import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ViewportLock } from "@/components/layout/viewport-lock";
import { ThemeProvider } from "@/components/layout/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "DevDNA — Your Developer DNA Report",
    template: "%s · DevDNA",
  },
  description:
    "Analyze any public GitHub profile and generate a fun, shareable Developer DNA report.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  openGraph: {
    title: "DevDNA — Your Developer DNA Report",
    description:
      "Enter a GitHub username and unlock your Developer Type, Chaos Index, Power Level, and more.",
    type: "website",
    siteName: "DevDNA",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevDNA",
    description: "Generate a shareable Developer DNA report from any GitHub profile.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full dark`}
    >
      <body className="relative flex min-h-svh flex-col font-sans antialiased">
        <ThemeProvider>
          <SiteHeader />
          <main className="relative z-10 min-h-0 flex-1">
            <ViewportLock>{children}</ViewportLock>
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
