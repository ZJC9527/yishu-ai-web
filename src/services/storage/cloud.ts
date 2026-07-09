"use client";

import { createClient } from "@/services/supabase/client";
import type { Divination } from "@/domain/liuyao/types";
import type { HistoryRecord, ToolId } from "@/domain/report/types";

/**
 * 云端存储服务 —— 登录用户使用
 */

/** 保存六爻占问到 Supabase */
export async function saveToCloud(divination: Divination): Promise<boolean> {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return false;

  const { error } = await supabase.from("divinations").upsert(
    {
      id: divination.id,
      user_id: user.id,
      tool_id: "liuyao" as ToolId,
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
    console.error("[saveToCloud] Error:", error.message, error.details);
  }

  return !error;
}

/** 从 Supabase 加载历史记录 */
export async function loadFromCloud(toolId?: ToolId, limit = 30): Promise<HistoryRecord[]> {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return [];

  let query = supabase
    .from("divinations")
    .select("id, tool_id, question, category, result, ai_reading, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (toolId) {
    query = query.eq("tool_id", toolId);
  }

  const { data } = await query;

  if (!data) return [];

  return data.map((row) => {
    const result = row.result as Divination;
    return {
      id: row.id,
      toolId: row.tool_id as ToolId,
      title: row.question || "心中默念",
      summary: result?.originalHexagram?.name && result?.changedHexagram?.name
        ? `${result.originalHexagram.name} → ${result.changedHexagram.name}`
        : "—",
      createdAt: row.created_at,
      divination: result,
    };
  });
}

/** 从 Supabase 加载单条记录 */
export async function loadOneFromCloud(id: string): Promise<HistoryRecord | null> {
  const supabase = createClient();

  const { data } = await supabase
    .from("divinations")
    .select("id, tool_id, question, category, result, ai_reading, created_at")
    .eq("id", id)
    .single();

  if (!data) return null;

  const result = data.result as Divination;
  return {
    id: data.id,
    toolId: data.tool_id as ToolId,
    title: data.question || "心中默念",
    summary: result?.originalHexagram?.name && result?.changedHexagram?.name
      ? `${result.originalHexagram.name} → ${result.changedHexagram.name}`
      : "—",
    createdAt: data.created_at,
    divination: result,
  };
}

/** 检查当前用户是否已登录 */
export async function isLoggedIn(): Promise<boolean> {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return !!user;
}
