import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0f1117",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Rafael Vieira · Backend Developer",
  description:
    "Graduando em Sistemas de Informação (UFBA). Construindo arquiteturas backend escaláveis com NestJS e TypeScript, e pesquisando qualidade de software no Aries Lab (CNPq PIBIC).",
  keywords: [
    "Rafael Vieira",
    "Backend Developer",
    "Engenharia de Software",
    "NestJS",
    "TypeScript",
    "Prisma",
    "Docker",
    "UFBA",
    "Aries Lab",
    "Test Smells",
    "AriesLinter",
    "SBES 2025",
  ],
  authors: [{ name: "Rafael Vieira", url: "https://github.com/viRafael" }],
  creator: "Rafael Vieira",
  openGraph: {
    title: "Rafael Vieira · Backend Developer",
    description:
      "Graduando em Sistemas de Informação (UFBA), construindo APIs robustas com NestJS/TypeScript e pesquisando qualidade de software.",
    url: "https://rafaelvieira.dev",
    siteName: "Rafael Vieira Portfolio",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rafael Vieira · Backend Developer",
    description:
      "Graduando em Sistemas de Informação (UFBA), construindo APIs robustas e pesquisando qualidade de software.",
  },
  icons: {
    icon: [
      {
        url: "/favicon.svg",
        type: "image/svg+xml",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={inter.variable}
    >
      <body>{children}</body>
    </html>
  );
}
