"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { lineKindLabel, lineText } from "@/domain/liuyao/hexagram";
import type { CoinSide } from "@/domain/liuyao/types";
import type { HistoryRecord } from "@/domain/report/types";
import { loadOneDivination } from "@/services/storage/unified";

const lineNames = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"];

const categoryLabel: Record<string, string> = {
  career: "事业",
  love: "感情",
  money: "财务",
  decision: "抉择",
  relationship: "人际",
  other: "其他",
};

function coinLabel(side: CoinSide) {
  return side === "heads" ? "阳" : "阴";
}

const headingIcons: Record<string, string> = {
  "核心结论": "◆",
  "当前处境": "◎",
  "变化趋势": "⇄",
  "建议行动": "✦",
  "风险提醒": "⚠",
  "一句话总结": "◈",
};

function renderMarkdown(text: string) {
  const lines = text.split("\n");
  const html: string[] = [];
  let inList = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const next = lines[i + 1];

    if (!line.trim() && next?.startsWith("## ")) {
      if (inList) { html.push("</ul>"); inList = false; }
      continue;
    }

    if (!line.trim()) {
      if (inList) { html.push("</ul>"); inList = false; }
      html.push("<br/>");
      continue;
    }

    if (line.startsWith("## ")) {
      if (inList) { html.push("</ul>"); inList = false; }
      const title = line.slice(3);
      const icon = headingIcons[title] ?? "";
      html.push(`<h3 class="rm-h3">${icon ? `<span class="rm-h3-icon">${icon}</span>` : ""}${escape(title)}</h3>`);
    } else if (line.startsWith("- ")) {
      if (!inList) { html.push('<ul class="rm-ul">'); inList = true; }
      html.push(`<li>${formatInline(line.slice(2))}</li>`);
    } else {
      if (inList) { html.push("</ul>"); inList = false; }
      html.push(`<p>${formatInline(line)}</p>`);
    }
  }
  if (inList) html.push("</ul>");
  return html.join("");
}

function escape(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function formatInline(text: string) {
  return escape(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/《(.+?)》/g, "《<em>$1</em>》");
}

export default function LiuyaoReportPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const [record, setRecord] = useState<HistoryRecord | null | undefined>(undefined);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!id) { setRecord(null); return; }
    loadOneDivination(id).then((found) => {
      setRecord(found ?? null);
    });
  }, [id]);

  async function copyReport() {
    const div = record?.divination;
    if (!div) return;
    const text = [
      `问题：${div.question || "心中默念"}`,
      `本卦：${div.originalHexagram.name}`,
      `变卦：${div.changedHexagram.name}`,
      `动爻：${div.movingLines.join("、") || "无"}`,
      "",
      div.aiReading ?? "",
    ].join("\n");
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  }

  if (record === undefined) {
    return <div className="liuyao-minimal-page"><p style={{ textAlign: "center", padding: 80 }}>加载中...</p></div>;
  }

  if (!record || !record.divination) {
    return (
      <div className="report-page">
        <Link href="/tools/liuyao" className="minimal-back">← 返回六爻</Link>
        <section style={{ textAlign: "center", padding: "80px 24px" }}>
          <h2>未找到这次占问记录</h2>
          <p style={{ color: "var(--muted)", marginBottom: 24 }}>
            记录可能已被清除或链接无效。
          </p>
          <Link href="/tools/liuyao" className="home-cta">重新起卦</Link>
        </section>
      </div>
    );
  }

  const div = record.divination;
  const hasChange = div.originalHexagram.key !== div.changedHexagram.key;

  return (
    <div className="report-page">
      <Link href="/tools/liuyao" className="minimal-back">← 返回六爻</Link>

      {/* ── 报告头部 ── */}
      <section className="report-header">
        <p className="home-kicker">占问报告</p>
        <h1>{div.question || "心中默念"}</h1>
        <p className="report-meta">
          {div.customCategory || categoryLabel[div.category] || div.category}
          {" · "}
          {new Date(div.createdAt).toLocaleDateString("zh-CN", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </section>

      {/* ── 卦象总览 ── */}
      <section className="report-hex-section">
        <div className="report-hex-cards">
          <div className="report-hex-card">
            <span>本卦</span>
            <div className="hex-glyph">
              {[...div.lines].reverse().map((line, i) => (
                <div key={i} className={`hex-glyph-yao ${line.moving ? "moving" : ""}`}>
                  {line.value === "yang" ? <div className="yao-solid" /> : <div className="yao-broken"><span /><span /></div>}
                </div>
              ))}
            </div>
            <strong>{div.originalHexagram.name}</strong>
            <p>{div.originalHexagram.meaning}</p>
          </div>
          {hasChange ? (
            <div className="report-hex-card">
              <span>变卦</span>
              <div className="hex-glyph">
                {[...div.changedLines].reverse().map((line, i) => (
                  <div key={i} className="hex-glyph-yao">
                    {line.value === "yang" ? <div className="yao-solid" /> : <div className="yao-broken"><span /><span /></div>}
                  </div>
                ))}
              </div>
              <strong>{div.changedHexagram.name}</strong>
              <p>{div.changedHexagram.meaning}</p>
            </div>
          ) : null}
          <div className="report-hex-card">
            <span>动爻</span>
            <strong className="report-moving-num">{div.movingLines.join("、") || "无"}</strong>
            <p>
              {div.movingLines.length
                ? `${div.movingLines.length} 爻动`
                : "当前局面相对稳定"}
            </p>
          </div>
        </div>
      </section>

      {/* ── 六爻详情 ── */}
      <section className="report-detail">
        <h2>六爻记录</h2>
        <div className="report-detail-list">
          {[...div.lines].reverse().map((line, i) => {
            const index = 5 - i;
            const item = div.throws[index];
            return (
              <div key={index} className={`report-detail-row ${line.moving ? "moving" : ""}`}>
                <span className="report-detail-name">{lineNames[index]}</span>
                <span className="report-detail-yao">
                  {lineText(line)}
                  {line.moving ? " ○" : ""}
                </span>
                <span className="report-detail-coins">
                  {item.coins.map((side, j) => (
                    <span key={j} className={`report-coin ${side}`}>
                      {coinLabel(side)}
                    </span>
                  ))}
                </span>
                <span className="report-detail-info">
                  {lineKindLabel(item.kind)} · {item.total}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── AI 解读正文 ── */}
      <section className="report-reading-section">
        <h2>AI 解读</h2>
        <div
          className="report-reading-content"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(div.aiReading || "") }}
        />
      </section>

      {/* ── 操作 ── */}
      <div className="report-actions">
        <button onClick={copyReport} className="report-btn-primary">
          {copied ? "✓ 已复制" : "复制报告"}
        </button>
        <Link href="/tools/liuyao" className="report-btn-secondary">重新起卦</Link>
      </div>

      {/* ── 免责 ── */}
      <p className="report-disclaimer">卦象仅作参考，AI 不替你决定，行动才是答案。</p>
    </div>
  );
}
