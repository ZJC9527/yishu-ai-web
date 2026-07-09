"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth, signOut } from "@/features/auth";
import { createClient } from "@/services/supabase/client";

type DivinationRecord = {
  id: string;
  tool_id: string;
  question: string;
  category: string;
  result: Record<string, unknown>;
  ai_reading: string | null;
  created_at: string;
};

const toolLabels: Record<string, string> = {
  liuyao: "六爻",
  meihua: "梅花",
  bazi: "八字",
  ziwei: "紫微",
  qimen: "奇门",
  tarot: "塔罗",
};

const categoryLabels: Record<string, string> = {
  career: "事业",
  love: "感情",
  money: "财务",
  decision: "抉择",
  relationship: "人际",
  other: "其他",
};

export default function UserPage() {
  const { user, loading, isGuest } = useAuth();
  const router = useRouter();
  const [records, setRecords] = useState<DivinationRecord[]>([]);
  const [loadingRecords, setLoadingRecords] = useState(true);

  useEffect(() => {
    if (!loading && isGuest) {
      router.push("/auth");
    }
  }, [loading, isGuest, router]);

  useEffect(() => {
    if (!user) return;

    const supabase = createClient();
    supabase
      .from("divinations")
      .select("id, tool_id, question, category, result, ai_reading, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(50)
      .then(({ data }) => {
        setRecords((data as DivinationRecord[]) || []);
        setLoadingRecords(false);
      });
  }, [user]);

  if (loading) {
    return (
      <div className="user-page">
        <p className="user-loading">加载中...</p>
      </div>
    );
  }

  if (!user) return null;

  const email = user.email ?? "";
  const nickname = user.user_metadata?.nickname || "用户";
  const createdAt = new Date(user.created_at).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="user-page">
      <Link href="/" className="minimal-back">← 返回首页</Link>

      {/* ── 账号信息 ── */}
      <section className="user-profile-section">
        <div className="user-avatar">
          {nickname.charAt(0).toUpperCase()}
        </div>
        <div className="user-info">
          <h1>{nickname}</h1>
          <p>{email}</p>
          <span className="user-joined">加入于 {createdAt}</span>
        </div>
      </section>

      {/* ── 操作 ── */}
      <section className="user-actions-section">
        <form action={signOut}>
          <button type="submit" className="user-logout-btn">退出登录</button>
        </form>
      </section>

      {/* ── 历史记录 ── */}
      <section className="user-history-section">
        <h2>历史占问</h2>

        {loadingRecords ? (
          <p className="user-loading">加载记录中...</p>
        ) : records.length === 0 ? (
          <div className="user-empty">
            <p>还没有占问记录</p>
            <Link href="/tools/liuyao" className="main-cta compact">开始第一次占问</Link>
          </div>
        ) : (
          <div className="user-history-list">
            {records.map((record) => {
              const result = record.result as { originalHexagram?: { name?: string }; changedHexagram?: { name?: string } };
              const hexName = result?.originalHexagram?.name || "";
              const changedName = result?.changedHexagram?.name || "";
              const summary = hexName && changedName && hexName !== changedName
                ? `${hexName} → ${changedName}`
                : hexName || "—";

              return (
                <Link
                  key={record.id}
                  href={`/tools/liuyao/report/${record.id}`}
                  className="user-history-item"
                >
                  <div className="user-history-item-header">
                    <span className="user-history-tool">{toolLabels[record.tool_id] || record.tool_id}</span>
                    <span className="user-history-category">{categoryLabels[record.category] || record.category}</span>
                  </div>
                  <strong className="user-history-question">
                    {record.question || "心中默念"}
                  </strong>
                  <p className="user-history-summary">{summary}</p>
                  <span className="user-history-time">
                    {new Date(record.created_at).toLocaleDateString("zh-CN", {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
