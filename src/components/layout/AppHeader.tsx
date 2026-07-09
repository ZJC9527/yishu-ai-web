"use client";

import Link from "next/link";
import { useAuth } from "@/features/auth";
import { MigrationPrompt } from "@/components/shared/MigrationPrompt";

const groups = [
  {
    title: "占问工具",
    items: [
      ["六爻占问", "/tools/liuyao", "已开放"],
      ["梅花易数", "/tools/meihua", "V1"],
      ["塔罗占问", "/tools/tarot", "V1"],
    ],
  },
  {
    title: "命理工具",
    items: [
      ["八字命书", "/tools/bazi", "V1"],
      ["紫微斗数", "/tools/ziwei", "V1"],
      ["奇门遁甲", "/tools/qimen", "V1"],
    ],
  },
  {
    title: "内容",
    items: [
      ["报告样例", "/#reports", ""],
      ["方法论", "/#method", ""],
      ["免责声明", "/#disclaimer", ""],
    ],
  },
];

export function AppHeader() {
  const { user, loading } = useAuth();

  return (
    <>
      <aside className="app-sidebar">
        <Link href="/" className="sidebar-brand">
          <span className="brand-seal">易</span>
          <span>
            <strong>易数解惑</strong>
            <small>AI Metaphysics Studio</small>
          </span>
        </Link>

        <nav className="sidebar-nav">
          <Link href="/" className="sidebar-home">首页</Link>
          {groups.map((group) => (
            <div className="sidebar-group" key={group.title}>
              <p>{group.title}</p>
              {group.items.map(([label, href, tag]) => (
                <Link href={href} key={href} className="sidebar-link">
                  <span>{label}</span>
                  {tag ? <em>{tag}</em> : null}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        {/* 用户状态区 */}
        <div className="sidebar-user">
          {loading ? (
            <span className="sidebar-user-loading">...</span>
          ) : user ? (
            <Link href="/user" className="sidebar-user-card">
              <span className="sidebar-user-avatar">
                {(user.user_metadata?.nickname || user.email || "U").charAt(0).toUpperCase()}
              </span>
              <span className="sidebar-user-info">
                <strong>{user.user_metadata?.nickname || "用户"}</strong>
                <small>{user.email}</small>
              </span>
            </Link>
          ) : (
            <div className="sidebar-user-guest">
              <Link href="/auth" className="sidebar-login-btn">登录 / 注册</Link>
              <small>登录后数据云端同步</small>
            </div>
          )}
        </div>
      </aside>

      {/* 数据迁移提示 */}
      <MigrationPrompt />
    </>
  );
}
