import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Tell tailwind-merge that our type styles are font sizes, not colors.
const twMerge = extendTailwindMerge({
  extend: { classGroups: { "font-size": [{ text: ["d1", "d2", "d3", "d4", "lead", "small"] }] } },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
