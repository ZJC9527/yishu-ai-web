import type { Divination, Hexagram } from "@/domain/liuyao/types";
import { Button } from "@/components/ui/Button";

export function HexagramResult({ divination, onSave, onCopy }: { divination: Divination | null; onSave: () => void; onCopy: () => void }) {
  return (
    <section className="liuyao-card">
      <p className="kicker">STEP 03</p>
      <h2>卦象结果</h2>
      {divination ? (
        <>
          <div className="hexagram-grid">
            <HexCard title="本卦" hexagram={divination.originalHexagram} />
            <HexCard title="变卦" hexagram={divination.changedHexagram} />
          </div>
          <div className="moving-box">
            <span>动爻</span>
            <strong>{divination.movingLines.join("、") || "无动爻"}</strong>
          </div>
          <div className="button-row">
            <Button variant="secondary" onClick={onSave}>保存到本地</Button>
            <Button variant="ghost" onClick={onCopy}>复制报告</Button>
          </div>
        </>
      ) : <p className="muted-text">完成六次摇卦后，这里会展示本卦、变卦和动爻。</p>}
    </section>
  );
}

function HexCard({ title, hexagram }: { title: string; hexagram: Hexagram }) {
  return (
    <div className="hex-card">
      <span>{title}</span>
      <strong>{hexagram.name}</strong>
      <p>{hexagram.meaning}</p>
    </div>
  );
}
