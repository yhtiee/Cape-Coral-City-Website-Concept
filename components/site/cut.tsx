import type { CSSProperties, ReactNode } from "react";

import { waters } from "@/lib/data/squad";
import { cn } from "@/lib/utils";

/** Text cut out of the canal map. Each `water` index shows a different stretch of the city. */
export function Cut({
  children,
  label,
  water = 1,
  zoom = 720,
  tone = "blue",
  flow = true,
  className,
  style,
}: {
  children: ReactNode;
  label: string;
  water?: number;
  zoom?: number;
  tone?: "blue" | "ivory" | "ink";
  flow?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const [x, y] = waters[water % waters.length];
  return (
    <span
      role="img"
      aria-label={label}
      className={cn("cut", tone === "ivory" && "cut-ivory", tone === "ink" && "cut-ink", flow && "cut-flow", className)}
      style={{ "--cut-x": `${x}%`, "--cut-y": `${y}%`, "--cut-size": `${zoom}px`, ...style } as CSSProperties}
    >
      {children}
    </span>
  );
}
