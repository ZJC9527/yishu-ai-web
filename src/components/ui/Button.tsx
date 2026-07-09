import type { ButtonHTMLAttributes, ReactNode } from "react";

export function Button({ children, variant = "primary", className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; variant?: "primary" | "secondary" | "ghost" }) {
  return <button className={`btn btn-${variant} ${className}`} {...props}>{children}</button>;
}
