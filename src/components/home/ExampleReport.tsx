export function ExampleReport() {
  return (
    <section id="reports" className="section-block report-preview">
      <div className="section-heading">
        <p className="kicker">REPORT FORMAT</p>
        <h2>报告不是玄乎其玄，而是帮你整理问题</h2>
      </div>
      <div className="report-layout">
        <div className="report-main-card">
          <span>核心结论</span>
          <h3>可以推进，但适合先做小范围验证。</h3>
          <p>卦象倾向于“有机会但变量仍在”，建议先确认现实信息，再决定是否投入更多资源。</p>
        </div>
        <div className="report-points">
          <div><strong>当前处境</strong><p>你已经有倾向，但担心风险。</p></div>
          <div><strong>变化趋势</strong><p>局面还在变化，不适合一次性押注。</p></div>
          <div><strong>建议行动</strong><p>给自己一个短周期观察窗口。</p></div>
        </div>
      </div>
    </section>
  );
}
