import { lineKindLabel, lineText } from "@/domain/liuyao/hexagram";
import type { CoinThrow, Line } from "@/domain/liuyao/types";

const names = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"];

export function LineList({ lines, throws }: { lines: Line[]; throws: CoinThrow[] }) {
  return (
    <section className="liuyao-card">
      <p className="kicker">STEP 02</p>
      <h2>六爻记录</h2>
      <div className="line-list">
        {Array.from({ length: 6 }).map((_, index) => {
          const line = lines[index];
          const item = throws[index];
          return (
            <div key={index} className={`line-item ${line ? "revealed" : ""}`}>
              <strong>{names[index]}</strong>
              {line && item ? (
                <>
                  <span className="line-symbol">{lineText(line)}{line.moving ? "  ×" : ""}</span>
                  <span className="line-meta">{lineKindLabel(item.kind)} · {item.total}</span>
                </>
              ) : (
                <>
                  <span className="line-symbol">━━  ━━</span>
                  <span className="line-meta">等待摇卦</span>
                </>
              )}
            </div>
          );
        }).reverse()}
      </div>
    </section>
  );
}
