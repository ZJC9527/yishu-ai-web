import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { PlaceholderReport } from "./PlaceholderReport";
import type { ToolConfig } from "./toolCatalog";

export function PlaceholderToolPage({ tool }: { tool: ToolConfig }) {
  return (
    <div className="tool-page">
      <div className="tool-hero placeholder-hero">
        <div>
          <Link href="/" className="back-link">← 返回工具矩阵</Link>
          <p className="kicker">V1 MOCK TOOL</p>
          <h1>{tool.name}</h1>
          <p>{tool.description}</p>
          <div className="placeholder-tags">
            <Badge tone="gold">即将开放</Badge>
            <Badge>适合：{tool.bestFor}</Badge>
          </div>
        </div>
        <div className="tool-hero-seal">{tool.accent}</div>
      </div>
      <div className="placeholder-layout">
        <section className="liuyao-card">
          <p className="kicker">EXAMPLE QUESTION</p>
          <h2>示例问题</h2>
          <p className="muted-text">{tool.example}</p>
          <div className="mock-form-box">V1 暂不开放完整排盘，先展示报告样式和工具入口。</div>
        </section>
        <section className="liuyao-card">
          <p className="kicker">MOCK REPORT</p>
          <h2>占位报告</h2>
          <PlaceholderReport />
        </section>
      </div>
    </div>
  );
}
