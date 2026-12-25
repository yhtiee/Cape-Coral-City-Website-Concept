"use client";

import { motion } from "motion/react";

import { cn } from "@/lib/utils";

const PLAYERS = [[38, 240], [210, 70], [190, 180], [190, 300], [210, 410], [400, 150], [370, 265], [640, 70], [640, 410], [780, 240]];

/** A pitch from above, on canal blue. With no `mark`, one place is empty: "You?" */
export function Pitch({ upright = false, mark, className }: { upright?: boolean; mark?: string; className?: string }) {
  const label = mark ? `A soccer pitch from above. ${mark}` : "A soccer pitch from above with ten players and one empty place marked in gold";
  const spot = (x: number, y: number) => (upright ? [y, 1000 - x * 0.95] : [x, y]);
  const [gx, gy] = mark ? (upright ? [240, 500] : [525, 240]) : upright ? [300, 468] : [560, 300];
  const pulse = {
    whileInView: { scale: [1, 1.28, 1] },
    viewport: { once: true, amount: 0.8 },
    transition: { duration: 1.1, delay: 0.35, ease: [0.22, 0.8, 0.24, 1] as const },
    style: { transformBox: "fill-box" as const, transformOrigin: "center" },
  };

  return (
    <svg viewBox={upright ? "0 0 480 1000" : "0 0 1050 480"} role="img" aria-label={label} className={cn("block h-auto w-full", className)}>
      <g fill="none" stroke="currentColor" strokeWidth="2">
        {upright ? (
          <>
            <path d="M1 1h478v998H1zM1 500h478" />
            <circle cx="240" cy="500" r="80" />
            <path d="M96 1v148h288V1M172 1v52h136V1M96 999V851h288v148M172 999v-52h136v52" />
          </>
        ) : (
          <>
            <path d="M1 1h1048v478H1zM525 1v478" />
            <circle cx="525" cy="240" r="84" />
            <path d="M1 96h156v288H1M1 172h54v136H1M1049 96H893v288h156M1049 172h-54v136h54" />
          </>
        )}
      </g>
      {!mark && PLAYERS.map(([x, y]) => {
        const [cx, cy] = spot(x, y);
        return <circle key={`${x}-${y}`} cx={cx} cy={cy} r={upright ? 16 : 13} fill="currentColor" />;
      })}
      <motion.circle cx={gx} cy={gy} r={mark ? (upright ? 24 : 18) : upright ? 32 : 26} className="fill-gold" {...pulse} />
      <text
        x={mark ? (upright ? 240 : 751) : upright ? 344 : 600}
        y={mark ? (upright ? 740 : 270) : upright ? 483 : 311}
        textAnchor={mark ? "middle" : "start"}
        fontSize={mark ? (upright ? 132 : 88) : upright ? 46 : 36}
        className="font-display font-extrabold"
        fill="currentColor"
      >
        {mark ?? "You?"}
      </text>
    </svg>
  );
}
