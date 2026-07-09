import type { Divination } from "@/domain/liuyao/types";
import type { HistoryRecord } from "@/domain/report/types";

const STORAGE_KEY = "yishu-ai-history";

export function loadHistory(): HistoryRecord[] {
  if (typeof window === "undefined") return [];

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as HistoryRecord[];
  } catch {
    return [];
  }
}

export function saveLiuyaoHistory(divination: Divination): HistoryRecord[] {
  const record: HistoryRecord = {
    id: divination.id,
    toolId: "liuyao",
    title: divination.question,
    summary: `${divination.originalHexagram.name} → ${divination.changedHexagram.name}`,
    createdAt: divination.createdAt,
    divination,
  };
  const existing = loadHistory().filter((item) => item.id !== record.id);
  const next = [record, ...existing].slice(0, 30);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function clearHistory(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}
