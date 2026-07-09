export function AiReadingPanel({ reading, isLoading }: { reading: string; isLoading: boolean }) {
  return (
    <section className="liuyao-card">
      <p className="kicker">AI READING</p>
      <h2>解读报告</h2>
      <div className="reading-box">{isLoading ? "正在生成解读..." : reading || "等待成卦后生成。"}</div>
    </section>
  );
}
