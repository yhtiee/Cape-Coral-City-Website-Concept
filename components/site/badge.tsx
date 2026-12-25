import { cn } from "@/lib/utils";

/** The club's published badge. Never redraw, recolor or crop it. */
export function Badge({ size = 52, alt = "", large = false, className }: { size?: number; alt?: string; large?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={large ? "/images/club-badge-960.webp" : "/images/club-badge-320.webp"}
      alt={alt}
      width={size}
      height={size}
      className={cn("shrink-0", className)}
    />
  );
}
