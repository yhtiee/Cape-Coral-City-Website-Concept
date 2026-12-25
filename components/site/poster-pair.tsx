"use client";

import { useMemo } from "react";

import { PictureCanvas } from "@/components/site/picture";
import { findMatch } from "@/lib/data/matches";
import { poster } from "@/lib/draw";

export function PosterPair() {
  const away = useMemo(() => poster(findMatch("celtic")), []);
  const home = useMemo(() => poster(findMatch("premier")), []);
  return (
    <div className="flex justify-center gap-6">
      <PictureCanvas picture={away} className="h-[min(48svh,40rem)] w-auto lg:h-[min(76svh,37vw,40rem)]" />
      <PictureCanvas picture={home} className="hidden h-[min(48svh,40rem)] w-auto md:block lg:h-[min(76svh,37vw,40rem)]" />
    </div>
  );
}
