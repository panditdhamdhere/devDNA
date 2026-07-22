"use client";

import { useEffect, useRef, useState } from "react";
import { toPng } from "html-to-image";
import QRCode from "qrcode";
import { Download, Share2 } from "lucide-react";
import type { DeveloperDnaReport } from "@/lib/types";
import { Button } from "@/components/ui/button";

export function ShareCard({
  report,
  compact = false,
}: {
  report: DeveloperDnaReport;
  compact?: boolean;
}) {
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
      width: compact ? 56 : 128,
      color: { dark: "#07090b", light: "#eef3f0" },
    }).then(setQr);
  }, [shareUrl, compact]);

  async function exportPng() {
    if (!ref.current) return;
    setBusy(true);
    try {
      const dataUrl = await toPng(ref.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#07090b",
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
    if (navigator.share) {
      await navigator.share({
        title: `${report.profile.login}'s DevDNA`,
        text: `${report.dna.developerType} · Power ${report.dna.powerLevel}`,
        url: shareUrl,
      });
      return;
    }
    await navigator.clipboard.writeText(shareUrl);
    alert("Link copied to clipboard");
  }

  if (compact) {
    return (
      <div className="flex h-full min-h-0 flex-col gap-2 overflow-hidden">
        <div className="flex shrink-0 gap-2">
          <Button variant="secondary" size="sm" onClick={shareNative}>
            <Share2 className="h-3.5 w-3.5" />
            Share
          </Button>
          <Button size="sm" onClick={exportPng} disabled={busy}>
            <Download className="h-3.5 w-3.5" />
            {busy ? "…" : "PNG"}
          </Button>
        </div>

        <div
          ref={ref}
          className="relative min-h-0 flex-1 overflow-hidden border border-white/10 bg-[#07090b] p-2.5 text-[#eef3f0]"
        >
          <div className="relative flex h-full flex-col justify-between gap-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={report.profile.avatarUrl}
                  alt=""
                  width={36}
                  height={36}
                  className="h-9 w-9 shrink-0 rounded-md"
                  crossOrigin="anonymous"
                />
                <div className="min-w-0">
                  <div className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#2dd4bf]">
                    DevDNA
                  </div>
                  <div className="truncate text-sm font-semibold">
                    @{report.profile.login}
                  </div>
                  <div className="truncate text-[11px] text-[#c8f542]">
                    {report.dna.developerType}
                  </div>
                </div>
              </div>
              {qr ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={qr} alt="QR" className="h-11 w-11 shrink-0" />
              ) : null}
            </div>

            <div className="grid grid-cols-2 gap-1">
              {[
                { label: "Power", value: String(report.dna.powerLevel) },
                {
                  label: "Lang",
                  value: report.dna.primaryLanguage?.name ?? "N/A",
                },
                { label: "Chaos", value: report.dna.chaosLevel },
                { label: "When", value: report.dna.codingSchedule },
              ].map((m) => (
                <div
                  key={m.label}
                  className="border border-white/10 bg-white/[0.03] px-1.5 py-1"
                >
                  <div className="font-mono text-[8px] uppercase text-white/45">
                    {m.label}
                  </div>
                  <div className="truncate text-[11px] font-semibold">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" size="sm" onClick={shareNative}>
          <Share2 className="h-3.5 w-3.5" />
          Share
        </Button>
        <Button size="sm" onClick={exportPng} disabled={busy}>
          <Download className="h-3.5 w-3.5" />
          {busy ? "…" : "PNG"}
        </Button>
      </div>

      <div
        ref={ref}
        className="relative w-full max-w-[680px] overflow-hidden rounded-2xl border border-white/10 bg-[#07090b] p-8 text-[#eef3f0]"
      >
        <div className="relative flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={report.profile.avatarUrl}
              alt=""
              width={84}
              height={84}
              className="h-[84px] w-[84px] rounded-xl"
              crossOrigin="anonymous"
            />
            <div className="min-w-0">
              <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#2dd4bf]">
                DevDNA
              </div>
              <div className="truncate text-3xl font-semibold">
                @{report.profile.login}
              </div>
              <div className="truncate text-[#c8f542]">
                {report.dna.developerType}
              </div>
            </div>
          </div>
          {qr ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={qr} alt="QR" className="h-24 w-24 rounded-lg" />
          ) : null}
        </div>
        <div className="relative mt-6 grid grid-cols-4 gap-3">
          {[
            { label: "Power", value: String(report.dna.powerLevel) },
            {
              label: "Lang",
              value: report.dna.primaryLanguage?.name ?? "N/A",
            },
            { label: "Chaos", value: report.dna.chaosLevel },
            { label: "When", value: report.dna.codingSchedule },
          ].map((m) => (
            <div
              key={m.label}
              className="border border-white/10 bg-white/[0.03] px-2 py-1.5"
            >
              <div className="font-mono text-[9px] uppercase text-white/45">
                {m.label}
              </div>
              <div className="truncate text-xs font-semibold">{m.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
