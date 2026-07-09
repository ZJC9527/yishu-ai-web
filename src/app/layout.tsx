import type { Metadata } from "next";
import { AppFooter } from "@/components/layout/AppFooter";
import { AppHeader } from "@/components/layout/AppHeader";
import "./globals.css";
import "../styles/theme.css";

export const metadata: Metadata = {
  title: "易数解惑 · AI 易学工具矩阵",
  description: "AI 易学工具平台 — 问有所指，卦有所应。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <AppHeader />
        <main className="site-main-v2">{children}</main>
        <AppFooter />
      </body>
    </html>
  );
}
