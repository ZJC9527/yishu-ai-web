"use client";

import { useEffect, useMemo, useState } from "react";
import {
  getChangedLines,
  getMovingLines,
  resolveHexagram,
  throwToLine,
  tossCoins,
} from "@/domain/liuyao/hexagram";
import type { CoinThrow, Divination, Line, QuestionCategory } from "@/domain/liuyao/types";

function generateUUID(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // HTTP 环境下的 fallback
  return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
    (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(16),
  );
}

export function useLiuyaoSession(initialQuestion = "") {
  const [question, setQuestion] = useState("");
  const [category, setCategory] = useState<QuestionCategory>("career");
  const [customCategory, setCustomCategory] = useState("");
  const [sessionQuestion, setSessionQuestion] = useState("");
  const [throws, setThrows] = useState<CoinThrow[]>([]);
  const [current, setCurrent] = useState<Divination | null>(null);
  const [reading, setReading] = useState("");
  const [isInterpreting, setIsInterpreting] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [notice, setNotice] = useState("");

  const lines = useMemo<Line[]>(() => throws.map((item, index) => throwToLine(item, index + 1)), [throws]);
  const latestThrow = throws.at(-1);

  useEffect(() => {
    if (initialQuestion.trim()) {
      setQuestion(initialQuestion.trim());
    }
  }, [initialQuestion]);

  function reset() {
    setQuestion("");
    setCategory("career");
    setCustomCategory("");
    setThrows([]);
    setCurrent(null);
    setReading("");
    setIsShaking(false);
    setNotice("");
  }

  function restartToss() {
    setSessionQuestion(question.trim());
    setThrows([]);
    setCurrent(null);
    setReading("");
    setIsShaking(false);
    setNotice("");
  }

  async function toss() {
    if (throws.length >= 6 || isShaking) return;

    setNotice("铜钱正在落定...");
    setIsShaking(true);
    const delay = 600 + Math.random() * 300;
    await new Promise((resolve) => window.setTimeout(resolve, delay));

    const nextThrows = [...throws, tossCoins()];
    setThrows(nextThrows);
    setIsShaking(false);
    setNotice("");

    if (nextThrows.length === 6) {
      const nextLines = nextThrows.map((item, index) => throwToLine(item, index + 1));
      const changedLines = getChangedLines(nextLines);
      const divination: Divination = {
        id: generateUUID(),
        question: sessionQuestion,
        category,
        customCategory: category === "other" ? customCategory.trim() : undefined,
        throws: nextThrows,
        lines: nextLines,
        changedLines,
        originalHexagram: resolveHexagram(nextLines),
        changedHexagram: resolveHexagram(changedLines),
        movingLines: getMovingLines(nextLines),
        createdAt: new Date().toISOString(),
      };
      setCurrent(divination);
    }
  }

  async function interpretCurrent(): Promise<Divination | null> {
    const divination = current;
    if (!divination) return null;

    setIsInterpreting(true);
    setReading("");
    try {
      const response = await fetch("/api/interpret", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(divination),
      });
      const data = (await response.json()) as { reading?: string; mocked?: boolean; error?: string };
      const nextReading = data.reading ?? data.error ?? "暂时无法生成解读。";
      setReading(nextReading);
      const updated = { ...divination, aiReading: nextReading };
      setCurrent(updated);
      setNotice(data.mocked ? "当前未配置 AI Key，已展示本地模拟解读。" : "AI 解读已生成。");
      return updated;
    } catch {
      setReading("暂时无法连接解读服务，请稍后重试。");
      setNotice("解读服务请求失败。");
      const updated = { ...divination, aiReading: "暂时无法连接解读服务，请稍后重试。" };
      setCurrent(updated);
      return updated;
    } finally {
      setIsInterpreting(false);
    }
  }

  function restore(divination: Divination) {
    setQuestion(divination.question);
    setCategory(divination.category);
    setThrows(divination.throws);
    setCurrent(divination);
    setReading(divination.aiReading ?? "");
    setNotice("已恢复本地历史记录。");
  }

  /** 一键快速起卦：一次性生成全部 6 爻 */
  function quickToss() {
    setSessionQuestion(question.trim());
    setIsShaking(false);
    setNotice("");
    setReading("");

    const allThrows: CoinThrow[] = [];
    for (let i = 0; i < 6; i++) {
      allThrows.push(tossCoins());
    }
    setThrows(allThrows);

    const allLines = allThrows.map((item, index) => throwToLine(item, index + 1));
    const changedLines = getChangedLines(allLines);
    const divination: Divination = {
      id: generateUUID(),
      question: question.trim(),
      category,
      customCategory: category === "other" ? customCategory.trim() : undefined,
      throws: allThrows,
      lines: allLines,
      changedLines,
      originalHexagram: resolveHexagram(allLines),
      changedHexagram: resolveHexagram(changedLines),
      movingLines: getMovingLines(allLines),
      createdAt: new Date().toISOString(),
    };
    setCurrent(divination);
  }

  return {
    question,
    setQuestion,
    sessionQuestion,
    category,
    setCategory,
    customCategory,
    setCustomCategory,
    throws,
    lines,
    latestThrow,
    current,
    reading,
    setReading,
    isInterpreting,
    isShaking,
    notice,
    setNotice,
    reset,
    restartToss,
    lockSessionQuestion() { if (throws.length === 0) setSessionQuestion(question.trim()); },
    toss,
    quickToss,
    interpretCurrent,
    restore,
  };
}
