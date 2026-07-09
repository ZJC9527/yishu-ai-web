import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { tools } from "@/features/tools/toolCatalog";

export function ToolGrid() {
  return (
    <section id="tools" className="section-block">
      <div className="section-heading">
        <p className="kicker">TOOLS</p>
        <h2>选择适合问题的工具</h2>
        <p>不同工具适合不同问题。第一版完整开放六爻，其余工具先用于验证平台结构和报告体验。</p>
      </div>
      <div className="tool-grid">
        {tools.map((tool) => (
          <Link href={tool.href} key={tool.id} className="tool-card">
            <div className="tool-accent">{tool.accent}</div>
            <div>
              <div className="tool-card-head">
                <h3>{tool.name}</h3>
                <Badge tone={tool.status === "available" ? "green" : "gold"}>{tool.status === "available" ? "已开放" : "V1 占位"}</Badge>
              </div>
              <p>{tool.description}</p>
              <small>适合：{tool.bestFor}</small>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
