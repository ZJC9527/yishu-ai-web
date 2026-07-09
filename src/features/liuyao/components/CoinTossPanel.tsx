import type { CoinThrow } from "@/domain/liuyao/types";

export function CoinTossPanel({ latestThrow, count, isShaking }: { latestThrow?: CoinThrow; count: number; isShaking: boolean }) {
  return (
    <section className="coin-stage">
      <div className="coin-row">
        {[0, 1, 2].map((index) => {
          const side = latestThrow?.coins[index];
          return (
            <div key={index} className={`coin ${side ? "" : "empty"} ${isShaking ? "shaking" : ""}`} style={{ animationDelay: `${index * 90}ms` }}>
              {side === "heads" ? "阳" : side === "tails" ? "阴" : "钱"}
            </div>
          );
        })}
      </div>
      <div className="progress-track">
        {Array.from({ length: 6 }).map((_, index) => <span key={index} className={`progress-dot ${index < count ? "done" : ""}`} />)}
      </div>
    </section>
  );
}
