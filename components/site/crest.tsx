import { cn } from "@/lib/utils";

/**
 * An opponent's badge. Until their real file is in public/images and named on the match,
 * a plain shield holds the place. It copies nobody's badge.
 */
export function Crest({ name, src, className }: { name: string; src?: string; className?: string }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={`${name} badge`} width={320} height={320} className={cn("object-contain", className)} />;
  }
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={`Plain shield in place of the ${name} badge`} className={className}>
      <path d="M100 4c26 17 55 24 84 24v74c0 48-34 76-84 94-50-18-84-46-84-94V28c29 0 58-7 84-24Z" fill="#0d0c0b" />
      <path d="M100 17c23 13 48 20 73 21v63c0 41-28 66-73 83-45-17-73-42-73-83V38c25-1 50-8 73-21Z" fill="none" stroke="#f3ede9" strokeWidth="4" />
      <path d="M31 122 169 50v32L38 150c-3-8-6-17-7-28Z" fill="#f3ede9" />
    </svg>
  );
}

