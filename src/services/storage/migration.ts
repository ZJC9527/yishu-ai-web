"use client";

import { createClient } from "@/services/supabase/client";
import { loadHistory, clearHistory } from "@/services/storage/history";
import type { HistoryRecord } from "@/domain/report/types";

/**
 * 游客模式策略：
 * - 未登录：所有数据存 localStorage（已有逻辑）
 * - 登录后：检查本地是否有数据，提示用户是否迁移到云端
 * - 迁移完成后清除本地数据
 */

const MIGRATION_FLAG_KEY = "yishu-ai-migrated";

/** 检查本地是否有待迁移的历史记录 */
export function hasLocalData(): boolean {
  const history = loadHistory();
  return history.length > 0;
}

/** 检查是否已经迁移过 */
export function hasMigrated(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(MIGRATION_FLAG_KEY) === "true";
}

/** 将本地历史记录迁移到 Supabase */
export async function migrateLocalToCloud(): Promise<{ migrated: number; errors: number }> {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { migrated: 0, errors: 0 };
  }

  const localHistory = loadHistory();

  if (localHistory.length === 0) {
    return { migrated: 0, errors: 0 };
  }

  let migrated = 0;
  let errors = 0;

  for (const record of localHistory) {
    const divination = record.divination;
    if (!divination) continue;

    const { error } = await supabase.from("divinations").upsert(
      {
        id: record.id,
        user_id: user.id,
        tool_id: record.toolId,
        question: divination.question || "",
        category: divination.category || "other",
        custom_category: divination.customCategory || null,
        result: divination,
        ai_reading: divination.aiReading || null,
        created_at: divination.createdAt,
      },
      { onConflict: "id" },
    );

    if (error) {
      errors++;
    } else {
      migrated++;
    }
  }

  // 迁移完成后清除本地数据并标记
  if (migrated > 0) {
    clearHistory();
    window.localStorage.setItem(MIGRATION_FLAG_KEY, "true");
  }

  return { migrated, errors };
}

/** 重置迁移标记（登出时调用） */
export function resetMigrationFlag(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(MIGRATION_FLAG_KEY);
}
