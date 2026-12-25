"use client";

import { useMemo, type ReactNode } from "react";

import { PictureActions, PictureCanvas } from "@/components/site/picture";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { Match } from "@/lib/data/matches";
import { poster, result } from "@/lib/draw";

/** Opens a match poster or a result post, ready to save or share. */
export function PosterDialog({ match, kind = "poster", children }: { match: Match; kind?: "poster" | "result"; children: ReactNode }) {
  const picture = useMemo(() => (kind === "result" ? result(match) : poster(match)), [match, kind]);
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{kind === "result" ? "Post the result" : "Match poster"}</DialogTitle>
          <DialogDescription>{match.opponent}, sized for {kind === "result" ? "a feed post" : "a story"}.</DialogDescription>
        </DialogHeader>
        <PictureCanvas picture={picture} className="mx-auto max-h-[56dvh] w-auto max-w-full" />
        <PictureActions picture={picture} text={`Cape Coral City FC and ${match.opponent}`} />
      </DialogContent>
    </Dialog>
  );
}
