import type { Metadata } from "next";
import { Space_Grotesk, Syne, JetBrains_Mono } from "next/font/google";
import { SiteHeader } from "@/components/layout/site-header";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { ParticleField } from "@/components/layout/particle-field";
import "./globals.css";

const display = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const body = Space_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "DevDNA — Your Developer DNA Report",
    template: "%s · DevDNA",
  },
  description:
    "Analyze any public GitHub profile and generate a fun, shareable Developer DNA report — Spotify Wrapped meets Steam profile for engineers.",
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
      className={`${display.variable} ${body.variable} ${mono.variable} h-full dark`}
    >
      <body className="relative min-h-full flex flex-col antialiased">
        <ThemeProvider>
          <ParticleField />
          <SiteHeader />
          <main className="relative z-10 flex-1">{children}</main>
          <footer className="relative z-10 border-t border-white/10 py-8 text-center text-sm text-slate-400">
            Built for fun · Powered by the GitHub API · Not affiliated with GitHub
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
