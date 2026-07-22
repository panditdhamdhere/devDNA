"use client";

import { useEffect, useRef, useState } from "react";
import { toPng } from "html-to-image";
import QRCode from "qrcode";
import { Download, Share2 } from "lucide-react";
import type { DeveloperDnaReport } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function ShareCard({ report }: { report: DeveloperDnaReport }) {
  const ref = useRef<HTMLDivElement>(null);
  const [qr, setQr] = useState<string>("");
  const [busy, setBusy] = useState(false);
  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/dna/${report.profile.login}`
      : `https://devdna.app/dna/${report.profile.login}`;

  useEffect(() => {
    QRCode.toDataURL(shareUrl, {
      margin: 1,
      width: 128,
      color: { dark: "#041018", light: "#ffffff" },
    }).then(setQr);
  }, [shareUrl]);

  async function exportPng() {
    if (!ref.current) return;
    setBusy(true);
    try {
      const dataUrl = await toPng(ref.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#061018",
      });
      const link = document.createElement("a");
      link.download = `devdna-${report.profile.login}.png`;
      link.href = dataUrl;
      link.click();
    } finally {
      setBusy(false);
    }
  }

  async function shareNative() {
    const url = shareUrl;
    if (navigator.share) {
      await navigator.share({
        title: `${report.profile.login}'s DevDNA`,
        text: `${report.dna.developerType} · Power ${report.dna.powerLevel}`,
        url,
      });
      return;
    }
    await navigator.clipboard.writeText(url);
    alert("Link copied to clipboard");
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle>Share Card</CardTitle>
            <CardDescription>Export a beautiful PNG of your Developer DNA</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={shareNative}>
              <Share2 className="h-4 w-4" />
              Share
            </Button>
            <Button onClick={exportPng} disabled={busy}>
              <Download className="h-4 w-4" />
              {busy ? "Exporting…" : "Export PNG"}
            </Button>
          </div>
        </div>
      </CardHeader>

      <div className="overflow-x-auto">
        <div
          ref={ref}
          className="relative w-[680px] overflow-hidden rounded-3xl border border-cyan-400/20 bg-[#061018] p-8 text-white"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.2),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(163,230,53,0.18),transparent_35%),radial-gradient(circle_at_70%_80%,rgba(244,114,182,0.12),transparent_40%)]" />
          <div className="relative flex items-start justify-between gap-6">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={report.profile.avatarUrl}
                alt=""
                width={88}
                height={88}
                className="h-22 w-22 rounded-2xl border border-white/20"
                crossOrigin="anonymous"
              />
              <div>
                <div className="text-sm uppercase tracking-[0.25em] text-cyan-300">
                  DevDNA
                </div>
                <div className="font-[family-name:var(--font-display)] text-3xl font-bold">
                  @{report.profile.login}
                </div>
                <div className="mt-1 text-lime-300">{report.dna.developerType}</div>
              </div>
            </div>
            {qr ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={qr} alt="QR code to profile" className="h-24 w-24 rounded-xl" />
            ) : null}
          </div>

          <div className="relative mt-8 grid grid-cols-4 gap-3">
            <Metric label="Power" value={String(report.dna.powerLevel)} />
            <Metric
              label="Top Language"
              value={report.dna.primaryLanguage?.name ?? "N/A"}
            />
            <Metric label="Chaos" value={report.dna.chaosLevel} />
            <Metric label="Schedule" value={report.dna.codingSchedule} />
          </div>

          <div className="relative mt-6 flex flex-wrap gap-2">
            {report.dna.achievements.slice(0, 6).map((badge) => (
              <span
                key={badge.id}
                className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs"
              >
                {badge.icon} {badge.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-3">
      <div className="text-[10px] uppercase tracking-wider text-slate-400">
        {label}
      </div>
      <div className="mt-1 truncate text-sm font-semibold">{value}</div>
    </div>
  );
}
