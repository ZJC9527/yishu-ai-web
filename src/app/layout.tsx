import type { Metadata } from "next";
import { AppFooter } from "@/components/layout/AppFooter";
import { AppHeader } from "@/components/layout/AppHeader";
import "./globals.css";
import "../styles/theme.css";

export const metadata: Metadata = {
  title: "易数解惑 · AI 易学工具矩阵",
  description: "类似 6yao.ai 的 AI 易学工具矩阵 Web 平台 V1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <div className="site-shell">
          <AppHeader />
          <main className="site-main">{children}</main>
          <AppFooter />
        </div>
      </body>
    </html>
  );
}
