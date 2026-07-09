"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn, signUp } from "@/features/auth";
import type { AuthResult } from "@/features/auth";

type Mode = "login" | "register";

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    let result: AuthResult;

    if (mode === "register") {
      result = await signUp(formData);
      if (result.success) {
        setSuccess("注册成功！请检查邮箱确认链接后登录。");
        setLoading(false);
        return;
      }
    } else {
      result = await signIn(formData);
      if (result.success) {
        router.push("/");
        router.refresh();
        return;
      }
    }

    setError(result.error || "操作失败，请重试");
    setLoading(false);
  }

  return (
    <div className="auth-page">
      <Link href="/" className="minimal-back">← 返回首页</Link>

      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h1>{mode === "login" ? "登录" : "注册"}</h1>
            <p>{mode === "login" ? "欢迎回来" : "创建你的账号"}</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {mode === "register" && (
              <div className="auth-field">
                <label htmlFor="nickname">昵称</label>
                <input
                  id="nickname"
                  name="nickname"
                  type="text"
                  placeholder="你希望怎么称呼你"
                  autoComplete="name"
                />
              </div>
            )}

            <div className="auth-field">
              <label htmlFor="email">邮箱</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="your@email.com"
                autoComplete="email"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="password">密码</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={6}
                placeholder="至少 6 位"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
              />
            </div>

            {error && <div className="auth-error">{error}</div>}
            {success && <div className="auth-success">{success}</div>}

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading
                ? "请稍候..."
                : mode === "login"
                  ? "登录"
                  : "注册"}
            </button>
          </form>

          <div className="auth-switch">
            {mode === "login" ? (
              <p>
                还没有账号？
                <button onClick={() => { setMode("register"); setError(""); setSuccess(""); }}>
                  注册
                </button>
              </p>
            ) : (
              <p>
                已有账号？
                <button onClick={() => { setMode("login"); setError(""); setSuccess(""); }}>
                  登录
                </button>
              </p>
            )}
          </div>

          <div className="auth-guest">
            <Link href="/">跳过，以游客身份使用</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
