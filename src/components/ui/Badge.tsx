import type { ReactNode } from "react";

export function Badge({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "gold" | "green" }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}
