import Image from "next/image";
import Link from "next/link";
import { RecentHistory } from "@/components/home/RecentHistory";
import { tools } from "@/features/tools/toolCatalog";

const questions = [
  "我该不该换工作？",
  "TA 现在怎么看我？",
  "这个项目还能继续吗？",
  "最近财务压力怎么破？",
  "这段关系还有机会吗？",
  "我该选择 A 还是 B？",
  "接下来三个月要注意什么？",
  "这次合作是否值得投入？",
];

export default function Home() {
  return (
    <div className="landing-page">
      <section className="minimal-hero">
        <p className="minimal-kicker">AI 易学工具矩阵</p>
        <h1>问有所指，卦有所应。</h1>
        <p className="minimal-subtitle">
          当你心里有事、难以决断时，用一卦帮你把问题摊开，把处境看清，把下一步想明白。
        </p>

        <div className="coin-visual" aria-hidden="true">
          <div className="coin-aura" />
          <Image className="real-coin coin-left" src="/coins/coin-obverse.png" alt="" width={918} height={918} priority />
          <Image className="real-coin coin-center" src="/coins/coin-obverse.png" alt="" width={918} height={918} priority />
          <Image className="real-coin coin-right" src="/coins/coin-obverse.png" alt="" width={918} height={918} priority />
        </div>

        <p className="ritual-line">一念既起，卦象自明。</p>

        <div className="question-marquee" aria-label="问题示例">
          <div className="question-track">
            {[...questions, ...questions].map((question, index) => (
              <Link key={`${question}-${index}`} href={`/tools/liuyao?q=${encodeURIComponent(question)}`}>{question}</Link>
            ))}
          </div>
        </div>

        <Link href="/tools/liuyao" className="main-cta">开始一次占问</Link>
      </section>

      <section className="lite-tools" id="tools">
        <p className="minimal-kicker">TOOLS</p>
        <h2>择一工具，问你所惑</h2>
        <div className="lite-tool-row">
          {tools.map((tool) => (
            <Link key={tool.id} href={tool.href} className={tool.id === "liuyao" ? "lite-tool active" : "lite-tool"}>
              <span>{tool.accent}</span>
              <strong>{tool.shortName}</strong>
              <small>{tool.bestFor}</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="report-sample-minimal" id="reports">
        <div>
          <p className="minimal-kicker">REPORT</p>
          <h2>不是替你决定，而是帮你看清问题。</h2>
        </div>
        <div className="sample-report-paper">
          <span>核心结论</span>
          <strong>可以推进，但适合先做小范围验证。</strong>
          <p>报告会把卦象拆成当前处境、变化趋势、建议行动和风险提醒，让你获得一个新的观察角度。</p>
        </div>
      </section>

      <RecentHistory />

      <footer className="link-matrix">
        <p>卦象仅作参考，AI 不替你决定，行动才是答案。</p>
        <span>易数解惑 V1 内测版</span>
      </footer>
    </div>
  );
}
