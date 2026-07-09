"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { HistoryRecord } from "@/domain/report/types";
import { loadHistory } from "@/services/storage/history";

export function RecentHistory() {
  const [history, setHistory] = useState<HistoryRecord[]>([]);

  useEffect(() => {
    setHistory(loadHistory().slice(0, 3));
  }, []);

  return (
    <section className="section-block history-preview">
      <div className="section-heading compact">
        <p className="kicker">HISTORY</p>
        <h2>最近记录</h2>
      </div>
      {history.length ? (
        <div className="history-grid">
          {history.map((item) => (
            <Link key={item.id} href={item.toolId === "liuyao" ? "/tools/liuyao" : `/tools/${item.toolId}`} className="history-card">
              <strong>{item.title}</strong>
              <p>{item.summary}</p>
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty-history">
          <p>暂无本地记录。完成一次六爻占问后，这里会显示最近报告。</p>
          <Link href="/tools/liuyao" className="btn btn-secondary">去试一次</Link>
        </div>
      )}
    </section>
  );
}
