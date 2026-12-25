"use client";

import { MotionConfig } from "motion/react";

/** Everyone who asks their device for less motion gets it, everywhere. */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
