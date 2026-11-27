import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content";
import { site } from "@/content/site";
import { LOCALES, hasLocale } from "@/content/types";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#0f1117",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  const ogLocale = lang === "pt" ? "pt_BR" : "en_US";

  return {
    metadataBase: new URL(site.url),
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: site.name, url: site.github }],
    creator: site.name,
    alternates: {
      canonical: `/${lang}`,
      languages: { "pt-BR": "/pt", en: "/en", "x-default": "/pt" },
    },
    robots: { index: true, follow: true },
    openGraph: {
      title: meta.title,
      description: meta.shortDescription,
      url: `/${lang}`,
      siteName: meta.siteName,
      locale: ogLocale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.shortDescription,
    },
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang === "pt" ? "pt-BR" : "en"} className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
