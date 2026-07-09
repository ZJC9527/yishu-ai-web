"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/features/auth";
import { MigrationPrompt } from "@/components/shared/MigrationPrompt";

const navLinks = [
  { label: "六爻占问", href: "/tools/liuyao", badge: "", icon: "☰" },
  { label: "梅花易数", href: "/tools/meihua", badge: "soon", icon: "❋" },
  { label: "塔罗占问", href: "/tools/tarot", badge: "soon", icon: "◇" },
  { label: "八字命书", href: "/tools/bazi", badge: "soon", icon: "◒" },
  { label: "紫微斗数", href: "/tools/ziwei", badge: "soon", icon: "✧" },
  { label: "奇门遁甲", href: "/tools/qimen", badge: "soon", icon: "⬡" },
];

export function AppHeader() {
  const { user, loading } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [shrink, setShrink] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setShrink(window.scrollY > 40);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={`top-nav ${shrink ? "top-nav-shrink" : ""}`}>
        <div className="top-nav-inner">
          {/* Logo */}
          <Link href="/" className="top-nav-brand">
            <span className="top-nav-seal">易</span>
            <span className="top-nav-name">易数解惑</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="top-nav-links">
            {navLinks.slice(0, 4).map((link) => (
              <Link key={link.href} href={link.href} className="top-nav-link" data-tooltip={link.label}>
                <span className="top-nav-link-icon">{link.icon}</span>
                <span className="top-nav-link-text">{link.label}</span>
                {link.badge ? <em>{link.badge}</em> : null}
              </Link>
            ))}
          </nav>

          {/* Right: User + Menu */}
          <div className="top-nav-right">
            {loading ? null : user ? (
              <Link href="/user" className="top-nav-avatar">
                {(user.user_metadata?.nickname || user.email || "U").charAt(0).toUpperCase()}
              </Link>
            ) : (
              <Link href="/auth" className="top-nav-login">登录</Link>
            )}
            <button
              className="top-nav-menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="菜单"
            >
              <span className={`hamburger ${menuOpen ? "open" : ""}`}>
                <span /><span /><span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="mobile-menu-overlay" onClick={() => setMenuOpen(false)}>
          <nav className="mobile-menu" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-menu-section">
              <p>占问工具</p>
              {navLinks.filter(l => ["六爻占问", "梅花易数", "塔罗占问"].includes(l.label)).map((link) => (
                <Link key={link.href} href={link.href} className="mobile-menu-link" onClick={() => setMenuOpen(false)}>
                  {link.label}
                  {link.badge ? <em>{link.badge}</em> : null}
                </Link>
              ))}
            </div>
            <div className="mobile-menu-section">
              <p>命理工具</p>
              {navLinks.filter(l => ["八字命书", "紫微斗数", "奇门遁甲"].includes(l.label)).map((link) => (
                <Link key={link.href} href={link.href} className="mobile-menu-link" onClick={() => setMenuOpen(false)}>
                  {link.label}
                  {link.badge ? <em>{link.badge}</em> : null}
                </Link>
              ))}
            </div>
            <div className="mobile-menu-section">
              <p>更多</p>
              <Link href="/user" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>个人中心</Link>
            </div>
            {!user && (
              <Link href="/auth" className="mobile-menu-cta" onClick={() => setMenuOpen(false)}>
                登录 / 注册
              </Link>
            )}
          </nav>
        </div>
      )}

      {/* 数据迁移提示 */}
      <MigrationPrompt />
    </>
  );
}
