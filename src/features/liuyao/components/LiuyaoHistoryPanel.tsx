"use client";

import { useEffect, useState } from "react";
import type { Divination } from "@/domain/liuyao/types";
import type { HistoryRecord } from "@/domain/report/types";
import { loadHistory } from "@/services/storage/history";

export function LiuyaoHistoryPanel({ onRestore }: { onRestore: (divination: Divination) => void }) {
  const [history, setHistory] = useState<HistoryRecord[]>([]);

  useEffect(() => {
    setHistory(loadHistory().filter((item) => item.toolId === "liuyao").slice(0, 5));
  }, []);

  return (
    <section className="liuyao-card">
      <p className="kicker">LOCAL HISTORY</p>
      <h2>本地历史</h2>
      <div className="liuyao-history-list">
        {history.length ? history.map((item) => item.divination ? (
          <button key={item.id} className="history-item" onClick={() => onRestore(item.divination!)}>
            <strong>{item.title}</strong>
            <span>{item.summary}</span>
          </button>
        ) : null) : <p className="muted-text">暂无本地历史。</p>}
      </div>
    </section>
  );
}
