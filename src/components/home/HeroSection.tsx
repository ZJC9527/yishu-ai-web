import Link from "next/link";

export function HeroSection() {
  return (
    <section className="home-hero">
      <div className="hero-copy">
        <p className="kicker">AI 易学工具矩阵</p>
        <h1>把传统术数，翻译成能看懂的决策参考。</h1>
        <p>
          从六爻占问开始，逐步接入梅花易数、八字命书、紫微斗数、奇门遁甲和塔罗占问。先问清楚问题，再让 AI 给你一个克制、有分寸的观察角度。
        </p>
        <div className="hero-actions">
          <Link href="/tools/liuyao" className="btn btn-primary">开始六爻占问</Link>
          <Link href="#tools" className="btn btn-ghost">查看全部工具</Link>
        </div>
      </div>
      <div className="hero-panel">
        <div className="oracle-ring"><span>六爻</span></div>
        <div className="mini-report-card">
          <span>示例问题</span>
          <strong>“我接下来三个月适合换工作吗？”</strong>
          <p>本卦 → 变卦 · AI 结构化解读 · 行动建议</p>
        </div>
      </div>
    </section>
  );
}
