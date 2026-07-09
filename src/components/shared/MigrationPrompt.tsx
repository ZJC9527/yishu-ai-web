"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/features/auth";
import { hasLocalData, hasMigrated, migrateLocalToCloud } from "@/services/storage/migration";

export function MigrationPrompt() {
  const { user, loading } = useAuth();
  const [show, setShow] = useState(false);
  const [migrating, setMigrating] = useState(false);
  const [result, setResult] = useState<{ migrated: number; errors: number } | null>(null);

  useEffect(() => {
    if (!loading && user && hasLocalData() && !hasMigrated()) {
      setShow(true);
    }
  }, [user, loading]);

  async function handleMigrate() {
    setMigrating(true);
    const res = await migrateLocalToCloud();
    setResult(res);
    setMigrating(false);

    // 3 秒后自动关闭
    setTimeout(() => setShow(false), 3000);
  }

  function handleSkip() {
    setShow(false);
  }

  if (!show) return null;

  return (
    <div className="migration-prompt">
      {result ? (
        <div className="migration-result">
          <span>✓</span>
          <p>已迁移 {result.migrated} 条记录到云端{result.errors > 0 ? `，${result.errors} 条失败` : ""}</p>
        </div>
      ) : (
        <>
          <p>检测到本地有历史占问记录，是否同步到你的账号？</p>
          <div className="migration-actions">
            <button onClick={handleMigrate} disabled={migrating}>
              {migrating ? "同步中..." : "同步到云端"}
            </button>
            <button onClick={handleSkip} className="migration-skip">
              暂不同步
            </button>
          </div>
        </>
      )}
    </div>
  );
}
