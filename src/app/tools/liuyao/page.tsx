"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useLiuyaoSession } from "@/features/liuyao/hooks/useLiuyaoSession";
import { loadHistory } from "@/services/storage/history";
import { saveDivination } from "@/services/storage/unified";
import { lineKindLabel, lineText } from "@/domain/liuyao/hexagram";
import type { CoinSide } from "@/domain/liuyao/types";
import type { HistoryRecord } from "@/domain/report/types";

const categories = [
  ["career", "事业", "☲"],
  ["love", "感情", "♡"],
  ["money", "财务", "☰"],
  ["decision", "抉择", "✧"],
  ["relationship", "人际", "◎"],
  ["other", "其他", "…"],
] as const;

const lineNames = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"];

function coinLabel(side: CoinSide) {
  return side === "heads" ? "阳" : "阴";
}

export default function LiuyaoPage() {
  return (
    <Suspense fallback={<div className="liuyao-minimal-page">正在载入六爻占问...</div>}>
      <LiuyaoTool />
    </Suspense>
  );
}

function LiuyaoTool() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const session = useLiuyaoSession(searchParams.get("q") ?? "");
  const latest = session.latestThrow;
  const [showToss, setShowToss] = useState(false);
  const [justRevealed, setJustRevealed] = useState(false);
  const [overlayState, setOverlayState] = useState<"tossing" | "result" | "interpreting" | "hidden">("hidden");
  const prevShaking = useRef(session.isShaking);
  const prevThrowCount = useRef(0);

  /* 摇动结束 → 铜钱结果动画 */
  useEffect(() => {
    if (prevShaking.current && !session.isShaking && latest) {
      setJustRevealed(true);
      const t = setTimeout(() => setJustRevealed(false), 700);
      prevShaking.current = false;
      return () => clearTimeout(t);
    }
    prevShaking.current = session.isShaking;
  }, [session.isShaking, latest]);

  /* 六次摇完 → 显示卦象结果，等用户点击"开始解读" */
  useEffect(() => {
    if (prevThrowCount.current === 5 && session.throws.length === 6) {
      setOverlayState("result");
    }
    prevThrowCount.current = session.throws.length;
  }, [session.throws.length]);

  async function startInterpreting() {
    setOverlayState("interpreting");
    const result = await session.interpretCurrent();
    if (result) {
      await saveDivination(result);
      setTimeout(() => {
        router.push(`/tools/liuyao/report/${result.id}`);
      }, 600);
    }
  }

  const [showConfirmModal, setShowConfirmModal] = useState(false);

  function startToss() {
    if (!session.question.trim()) {
      setShowConfirmModal(true);
      return;
    }
    session.restartToss();
    setOverlayState("tossing");
    setShowToss(true);
  }

  /* ───── 历史记录 ───── */
  const [recentHistory, setRecentHistory] = useState<HistoryRecord[]>([]);
  useEffect(() => {
    const all = loadHistory();
    setRecentHistory(all.filter((r) => r.toolId === "liuyao").slice(0, 30));
  }, [session.current]);

  return (
    <div className="liuyao-minimal-page">
      <Link href="/" className="minimal-back">← 返回首页</Link>

      <div className="liuyao-tool-layout">
      {/* ───── 起卦 ───── */}
      <section className="liuyao-start-panel">
        <div className="step-badge">起卦</div>
        <p className="minimal-kicker">六爻占问</p>
        <h1>心有所问，一事一卦。</h1>
        <p>六爻适合问具体事情。问题越具体，AI 解读越能围绕现实处境展开。</p>

        <textarea
          value={session.question}
          onChange={(event) => session.setQuestion(event.target.value)}
          placeholder="例如：我接下来三个月适合换工作吗？（可选，也可默念跳过）"
          className="minimal-question-input"
        />

        <div className="category-pills">
          {categories.map(([value, label, icon]) => (
            <button
              key={value}
              className={session.category === value ? "active" : ""}
              onClick={() => session.setCategory(value)}
            >
              <span className="cat-icon">{icon}</span>{label}
            </button>
          ))}
        </div>

        {session.category === "other" ? (
          <input
            type="text"
            value={session.customCategory}
            onChange={(e) => session.setCustomCategory(e.target.value)}
            placeholder="如：健康、学业、出行..."
            className="custom-category-input"
          />
        ) : null}

        <button onClick={startToss} className="main-cta" style={{ marginTop: 28 }}>
          开始摇卦
        </button>
      </section>

      <aside className="liuyao-side-panel">
        <section className="coin-ambient">
          <div className="coin-ambient-inner">
            {[0, 1, 2].map((i) => (
              <div key={i} className="coin-float" style={{ animationDelay: `${i * 0.6}s` }}>
                <Image
                  src={i === 1 ? "/coins/coin-reverse.png" : "/coins/coin-obverse.png"}
                  alt=""
                  width={918}
                  height={918}
                />
              </div>
            ))}
          </div>
          <p>诚心默念，摇钱起卦</p>
        </section>

      {/* ───── 最近历史 ───── */}
      {recentHistory.length > 0 ? (
        <section className="liuyao-history-section">
          <div className="step-badge">历史占问</div>
          <div className="liuyao-history-list">
            {recentHistory.map((record) => (
              <Link
                key={record.id}
                href={`/tools/liuyao/report/${record.id}`}
                className="liuyao-history-item"
              >
                <span className="liuyao-history-title">
                  {record.title || "心中默念"}
                </span>
                <span className="liuyao-history-summary">{record.summary}</span>
                <span className="liuyao-history-time">
                  {new Date(record.createdAt).toLocaleDateString("zh-CN")}
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : (
        <section className="liuyao-history-section empty">
          <div className="step-badge">历史占问</div>
          <div className="empty-history-card">
            <div className="empty-history-seal">卦</div>
            <strong>等待第一卦</strong>
            <p>完成一次起卦后，报告会自动保存到这里。</p>
          </div>
        </section>
      )}
      </aside>
      </div>

      {/* ───── 摇卦全屏浮层 ───── */}
      {showToss ? <TossOverlay session={session} justRevealed={justRevealed} overlayState={overlayState} onClose={() => setShowToss(false)} onStartInterpreting={startInterpreting} /> : null}

      {/* ───── 未填写问题确认弹窗 ───── */}
      {showConfirmModal ? (
        <div className="simple-modal-backdrop" onClick={() => setShowConfirmModal(false)}>
          <div className="confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="confirm-modal-icon">?</div>
            <strong>你没有写下具体问题</strong>
            <p>古人常心中默念而摇卦，卦象自有回应。但写下问题能让 AI 解读更有针对性，你可以选择填写后继续，也可以直接摇卦。</p>
            <div className="confirm-modal-actions">
              <button className="btn btn-ghost" onClick={() => setShowConfirmModal(false)}>回去填写</button>
              <button className="btn btn-secondary" onClick={() => { setShowConfirmModal(false); session.restartToss(); setShowToss(true); }}>心中默念，直接摇卦</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function TossOverlay({
  session,
  justRevealed,
  overlayState,
  onClose,
  onStartInterpreting,
}: {
  session: ReturnType<typeof useLiuyaoSession>;
  justRevealed: boolean;
  overlayState: "tossing" | "result" | "interpreting" | "hidden";
  onClose: () => void;
  onStartInterpreting: () => void;
}) {
  const latest = session.latestThrow;
  const div = session.current;
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);

  function handleClose() {
    if (overlayState === "tossing" && session.throws.length === 0) {
      onClose();
    } else {
      setShowCloseConfirm(true);
    }
  }

  return (
    <div className="toss-overlay" onClick={overlayState === "tossing" ? handleClose : undefined}>
      <div className="toss-overlay-panel" onClick={(e) => e.stopPropagation()}>
        <button className="toss-overlay-close" onClick={handleClose} aria-label="关闭">✕</button>
        <div className="toss-overlay-panel-inner">

        <div className="toss-overlay-question">
          {session.sessionQuestion ? `"${session.sessionQuestion}"` : "心中默念"}
        </div>

        {overlayState === "result" && div ? (
          <>
            <p className="minimal-kicker" style={{ textAlign: "center" }}>RESULT</p>
            <h2 className="toss-overlay-title">卦象已成</h2>

            <div className="toss-result-hex">
              <div className="toss-result-hex-item">
                <span>本卦</span>
                <strong>{div.originalHexagram.name}</strong>
                <p>{div.originalHexagram.meaning}</p>
              </div>
              {div.originalHexagram.key !== div.changedHexagram.key ? (
                <div className="toss-result-hex-item">
                  <span>变卦</span>
                  <strong>{div.changedHexagram.name}</strong>
                  <p>{div.changedHexagram.meaning}</p>
                </div>
              ) : null}
              <div className="toss-result-hex-item">
                <span>动爻</span>
                <strong>{div.movingLines.join("、") || "无"}</strong>
                <p>{div.movingLines.length ? `${div.movingLines.length} 爻动` : "局面相对稳定"}</p>
              </div>
            </div>

            <div className="toss-result-lines">
              {div.lines.map((line, i) => {
                const item = div.throws[i];
                return (
                  <div key={i} className={`toss-result-line ${line.moving ? "moving" : ""}`}>
                    <span className="toss-result-line-pos">{lineNames[i]}</span>
                    <span className="toss-result-line-yao">
                      {lineText(line)}
                      {line.moving ? " ○" : ""}
                    </span>
                    <span className="toss-result-line-coins">
                      {item.coins.map((side, j) => (
                        <span key={j} className={`toss-result-coin-label ${side}`}>
                          {coinLabel(side)}
                        </span>
                      ))}
                    </span>
                    <span className="toss-result-line-info">
                      {lineKindLabel(item.kind)} · {item.total}
                    </span>
                  </div>
                );
              }).reverse()}
            </div>

            <button
              onClick={onStartInterpreting}
              disabled={session.isInterpreting}
              className="main-cta"
              style={{ marginTop: 24, padding: "14px 38px", fontSize: 18 }}
            >
              {session.isInterpreting ? "解读中..." : "开始解读"}
            </button>
          </>
        ) : overlayState === "interpreting" ? (
          <>
            <p className="minimal-kicker" style={{ textAlign: "center" }}>INTERPRETING</p>
            <h2 className="toss-overlay-title">卦象已得，正在解读</h2>
            <p className="toss-overlay-hint">
              本卦 <strong>{div?.originalHexagram.name}</strong>
              {div && div.originalHexagram.key !== div.changedHexagram.key ? (
                <>　→　变卦 <strong>{div.changedHexagram.name}</strong></>
              ) : null}
            </p>
            <div className="minimal-progress" style={{ marginTop: 28 }}>
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="done" />
              ))}
            </div>
            <p style={{ marginTop: 20, color: "var(--gold)", fontSize: 14, letterSpacing: ".08em" }}>
              正在连接 AI 解读，即将为您生成报告...
            </p>
          </>
        ) : (
          <>
            <p className="minimal-kicker" style={{ textAlign: "center" }}>SHAKE</p>
            <h2 className="toss-overlay-title">
              {session.throws.length === 0 ? "准备摇第一爻" : `第 ${session.throws.length} / 6 爻`}
            </h2>
            <p className="toss-overlay-hint">
              {session.throws.length === 0 ? "诚心默念你的问题，点下方按钮开始。" : "继续摇，直到六爻齐备。"}
            </p>

            {session.notice ? <div className="minimal-notice">{session.notice}</div> : null}

            <div className="toss-overlay-coins">
              {[0, 1, 2].map((index) => {
                const side = latest?.coins[index];
                const hasSide = !!side;
                const coinImg = side === "heads" ? "/coins/coin-obverse.png" : side === "tails" ? "/coins/coin-reverse.png" : "/coins/coin-obverse.png";
                const stateClass = session.isShaking ? "shaking"
                  : justRevealed && hasSide ? "toss-coin-result"
                  : hasSide ? "revealed"
                  : "idle";
                return (
                  <div key={index} className={`toss-coin overlay-coin ${stateClass}`} style={{ animationDelay: `${index * 90}ms` }}>
                    <Image className="toss-coin-img" src={coinImg} alt="" width={918} height={918} />
                    {hasSide ? <span className={`coin-label ${side === "heads" ? "yang" : "yin"}`}>{side === "heads" ? "阳" : "阴"}</span> : null}
                  </div>
                );
              })}
            </div>

            <div className="minimal-progress" style={{ marginTop: 28 }}>
              {Array.from({ length: 6 }).map((_, index) => (
                <span key={index} className={index < session.throws.length ? "done" : ""} />
              ))}
            </div>

            <button
              onClick={session.toss}
              disabled={session.isShaking || session.isInterpreting || session.throws.length >= 6}
              className="main-cta"
              style={{ marginTop: 20, padding: "14px 38px", fontSize: 18 }}
            >
              {session.isShaking ? "铜钱翻转中..." : session.throws.length >= 6 ? "六爻已成" : "摇铜钱"}
            </button>
          </>
        )}
        </div>

        {showCloseConfirm ? (
          <div className="toss-close-confirm" onClick={() => setShowCloseConfirm(false)}>
            <div className="toss-close-confirm-box" onClick={(e) => e.stopPropagation()}>
              <p>确定要退出吗？</p>
              <p className="toss-close-confirm-sub">
                {session.throws.length > 0 && session.throws.length < 6
                  ? `你已经摇了 ${session.throws.length} 次，退出后将丢失当前进度。`
                  : "退出后将返回首页。"}
              </p>
              <div className="toss-close-confirm-actions">
                <button onClick={() => setShowCloseConfirm(false)}>继续摇卦</button>
                <button onClick={onClose}>确定退出</button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
