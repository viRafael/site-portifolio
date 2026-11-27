import { ImageResponse } from "next/og";
import { getDictionary } from "@/content";
import { LOCALES, hasLocale } from "@/content/types";

export const alt = "Rafael Vieira";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = getDictionary(hasLocale(lang) ? lang : "pt");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 88,
          background: "#0f1117",
          color: "#e2e8f0",
          borderLeft: "16px solid #FF4800",
        }}
      >
        <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -2 }}>Rafael Vieira</div>
        <div style={{ fontSize: 40, color: "#FF4800", marginTop: 12 }}>{dict.sidebar.role}</div>
        <div style={{ fontSize: 34, color: "#a8b0c8", marginTop: 36, maxWidth: 900 }}>
          {dict.sidebar.tagline}
        </div>
        <div style={{ fontSize: 28, color: "#8a92ab", marginTop: 40 }}>
          NestJS · TypeScript · UFBA · Salvador, BA
        </div>
      </div>
    ),
    size,
  );
}
