import Image from "next/image";
import Link from "next/link";
import { tools } from "@/features/tools/toolCatalog";

export default function Home() {
  return (
    <div className="home-page">
      {/* ── Hero ── */}
      <section className="home-hero">
        <p className="home-kicker">AI 易学工具平台</p>

        <div className="coin-visual" aria-hidden="true">
          <div className="coin-aura" />
          <Image className="real-coin coin-left" src="/coins/coin-obverse.png" alt="" width={918} height={918} priority />
          <Image className="real-coin coin-center" src="/coins/coin-obverse.png" alt="" width={918} height={918} priority />
          <Image className="real-coin coin-right" src="/coins/coin-reverse.png" alt="" width={918} height={918} priority />
        </div>

        <h1 className="home-title">问有所指，卦有所应。</h1>
        <p className="home-subtitle">
          心里有事、难以决断时，用一卦帮你把问题摊开，把处境看清。
        </p>

        <Link href="#tools" className="home-cta">选择工具开始</Link>
      </section>

      {/* ── Tools ── */}
      <section className="home-tools" id="tools">
        <p className="home-kicker">TOOLS</p>
        <h2>择一工具，问你所惑</h2>

        <div className="home-tool-group">
          <p className="home-tool-group-title">占问工具</p>
          <div className="home-tool-grid">
            {tools.filter(t => ["liuyao", "meihua", "tarot"].includes(t.id)).map((tool) => (
              <Link key={tool.id} href={tool.href} className={`home-tool-card ${tool.status === "available" ? "active" : ""}`}>
                <div className="home-tool-title-row">
                  <span className="home-tool-accent">{tool.accent}</span>
                  <strong>{tool.name}</strong>
                </div>
                <small>{tool.description}</small>
                {tool.status !== "available" && <em>即将上线</em>}
              </Link>
            ))}
          </div>
        </div>

        <div className="home-tool-group">
          <p className="home-tool-group-title">命理工具</p>
          <div className="home-tool-grid">
            {tools.filter(t => ["bazi", "ziwei", "qimen"].includes(t.id)).map((tool) => (
              <Link key={tool.id} href={tool.href} className={`home-tool-card ${tool.status === "available" ? "active" : ""}`}>
                <div className="home-tool-title-row">
                  <span className="home-tool-accent">{tool.accent}</span>
                  <strong>{tool.name}</strong>
                </div>
                <small>{tool.description}</small>
                {tool.status !== "available" && <em>即将上线</em>}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Us ── */}
      <section className="home-features">
        <p className="home-kicker">WHY</p>
        <h2>不是算命，是决策辅助</h2>
        <div className="home-feature-list">
          <div className="home-feature-item">
            <span>◎</span>
            <div>
              <strong>结合你的问题解读</strong>
              <p>不是通用模板，AI 围绕你的具体处境展开分析</p>
            </div>
          </div>
          <div className="home-feature-item">
            <span>☽</span>
            <div>
              <strong>24 小时在线，不评判</strong>
              <p>深夜纠结时打开就能用，没有社交压力</p>
            </div>
          </div>
          <div className="home-feature-item">
            <span>✦</span>
            <div>
              <strong>看清问题，不替你决定</strong>
              <p>报告拆解处境、趋势、风险，最终行动由你掌握</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Report Preview ── */}
      <section className="home-report" id="reports">
        <p className="home-kicker">REPORT</p>
        <h2>帮你把模糊的感觉变成清晰的思路</h2>
        <div className="home-report-card">
          <span>示例 · 核心结论</span>
          <strong>方向没问题，但节奏需要调整——先小步验证，再全力投入。</strong>
          <p>每份报告会拆解你的处境、指出变化趋势、给出行动建议和风险提醒。不是一句"大吉大利"，而是一个可以落地的思考框架。</p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="home-footer">
        <p>卦象仅作参考，AI 不替你决定，行动才是答案。</p>
        <span>易数解惑 · V1 内测版</span>
      </footer>
    </div>
  );
}
