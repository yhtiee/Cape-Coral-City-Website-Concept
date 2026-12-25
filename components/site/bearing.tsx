import type { Ground } from "@/lib/data/grounds";
import { cn } from "@/lib/utils";

/** A small dial pointing from Cape Coral to the ground. The words carry the meaning. */
export function Bearing({ ground, className }: { ground: Ground; className?: string }) {
  return (
    <svg viewBox="0 0 36 36" aria-hidden className={cn("size-8 shrink-0", className)}>
      <circle cx="18" cy="18" r="17" fill="none" className="stroke-edge" />
      <path d="M18 1v4" className="stroke-edge" strokeWidth="1.5" />
      {ground.bearing === null ? (
        <circle cx="18" cy="18" r="7" className="fill-gold stroke-gold-text" strokeWidth="1.5" />
      ) : (
        <path d="M18 5 22 22 18 19.5 14 22Z" fill="currentColor" transform={`rotate(${ground.bearing} 18 18)`} />
      )}
    </svg>
  );
}
