import { ImageResponse } from "next/og";
import { generateDeveloperDna } from "@/lib/dna/generate";
import { safeUsername } from "@/lib/utils";

export const runtime = "nodejs";
export const alt = "DevDNA Developer Genome Report";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Props = { params: Promise<{ username: string }> };

export default async function OgImage({ params }: Props) {
  const { username } = await params;
  const cleaned = safeUsername(decodeURIComponent(username));

  let login = cleaned;
  let developerType = "Developer";
  let powerLevel = 0;
  let chaosLevel = "Balanced";
  let language = "Code";
  let schedule = "Builder";
  let avatarUrl = "";

  try {
    const report = await generateDeveloperDna(cleaned);
    login = report.profile.login;
    developerType = report.dna.developerType;
    powerLevel = report.dna.powerLevel;
    chaosLevel = report.dna.chaosLevel;
    language = report.dna.primaryLanguage?.name ?? "Polyglot";
    schedule = report.dna.codingSchedule;
    avatarUrl = report.profile.avatarUrl;
  } catch {
    // Fallback card still renders for unknown/rate-limited users
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 56,
          background: "#07090b",
          color: "#eef3f0",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 85% 15%, rgba(45,212,191,0.22), transparent 42%), radial-gradient(circle at 10% 90%, rgba(200,245,66,0.12), transparent 40%)",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarUrl}
                width={108}
                height={108}
                alt=""
                style={{ borderRadius: 999, border: "2px solid rgba(255,255,255,0.15)" }}
              />
            ) : (
              <div
                style={{
                  width: 108,
                  height: 108,
                  borderRadius: 999,
                  background: "rgba(45,212,191,0.2)",
                }}
              />
            )}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  fontSize: 22,
                  letterSpacing: 4,
                  textTransform: "uppercase",
                  color: "#2dd4bf",
                  fontFamily: "ui-monospace, monospace",
                }}
              >
                DevDNA
              </div>
              <div style={{ fontSize: 64, fontWeight: 700, marginTop: 4 }}>
                @{login}
              </div>
              <div style={{ fontSize: 30, color: "#c8f542", marginTop: 4 }}>
                {developerType}
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
            }}
          >
            <div
              style={{
                fontSize: 18,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: "rgba(238,243,240,0.55)",
                fontFamily: "ui-monospace, monospace",
              }}
            >
              Power
            </div>
            <div
              style={{
                fontSize: 72,
                fontWeight: 700,
                fontFamily: "ui-monospace, monospace",
                color: "#2dd4bf",
              }}
            >
              {powerLevel}
            </div>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            gap: 16,
          }}
        >
          {[
            { label: "Language", value: language },
            { label: "Schedule", value: schedule },
            { label: "Chaos", value: chaosLevel },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                padding: "18px 20px",
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.04)",
                borderRadius: 16,
              }}
            >
              <div
                style={{
                  fontSize: 16,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: "rgba(238,243,240,0.5)",
                  fontFamily: "ui-monospace, monospace",
                }}
              >
                {item.label}
              </div>
              <div style={{ fontSize: 28, fontWeight: 600, marginTop: 8 }}>
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
