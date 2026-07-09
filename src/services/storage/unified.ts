"use client";

import type { Divination } from "@/domain/liuyao/types";
import type { HistoryRecord, ToolId } from "@/domain/report/types";
import { loadHistory, saveLiuyaoHistory } from "./history";
import { saveToCloud, loadFromCloud, loadOneFromCloud, isLoggedIn } from "./cloud";

/**
 * 统一存储接口 —— 自动根据登录状态选择本地或云端
 */

/** 保存六爻占问结果 */
export async function saveDivination(divination: Divination): Promise<void> {
  const loggedIn = await isLoggedIn();

  if (loggedIn) {
    await saveToCloud(divination);
  } else {
    saveLiuyaoHistory(divination);
  }
}

/** 加载历史记录列表 */
export async function loadDivinations(toolId?: ToolId, limit = 30): Promise<HistoryRecord[]> {
  const loggedIn = await isLoggedIn();

  if (loggedIn) {
    return await loadFromCloud(toolId, limit);
  } else {
    const all = loadHistory();
    const filtered = toolId ? all.filter((r) => r.toolId === toolId) : all;
    return filtered.slice(0, limit);
  }
}

/** 加载单条记录 */
export async function loadOneDivination(id: string): Promise<HistoryRecord | null> {
  const loggedIn = await isLoggedIn();

  if (loggedIn) {
    // 先从云端找
    const cloudRecord = await loadOneFromCloud(id);
    if (cloudRecord) return cloudRecord;
  }

  // 回退到本地
  const all = loadHistory();
  return all.find((r) => r.id === id) ?? null;
}
