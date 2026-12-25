"use client";

import { useEffect, useRef, useState } from "react";
import { DownloadIcon, Share2Icon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import type { Picture } from "@/lib/draw";
import { cn } from "@/lib/utils";

/** Draws to a hidden layer first, so the picture never flickers while someone types. */
export function PictureCanvas({ picture, className, onReady }: { picture: Picture; className?: string; onReady?: (c: HTMLCanvasElement) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    let live = true;
    const next = document.createElement("canvas");
    next.width = picture.width;
    next.height = picture.height;
    picture.draw(next.getContext("2d")!).then(() => {
      const c = ref.current;
      if (!live || !c) return;
      c.width = picture.width;
      c.height = picture.height;
      c.getContext("2d")!.drawImage(next, 0, 0);
      setDrawn(true);
      onReady?.(c);
    }).catch(() => live && toast.error("The picture could not be drawn", { description: "Check your connection, then open it again." }));
    return () => { live = false; };
  }, [picture, onReady]);

  return (
    <canvas
      ref={ref}
      width={picture.width}
      height={picture.height}
      role="img"
      aria-label={picture.alt}
      className={cn("block h-auto w-full bg-water transition-opacity duration-500 ease-flow", drawn ? "opacity-100" : "opacity-0", className)}
    />
  );
}

async function toFile(picture: Picture) {
  const c = document.createElement("canvas");
  c.width = picture.width;
  c.height = picture.height;
  await picture.draw(c.getContext("2d")!);
  const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/png"));
  if (!blob) throw new Error("No picture");
  return new File([blob], picture.name, { type: "image/png" });
}

/** Share opens the phone's own share menu. Where there is none, only Save shows. */
export function PictureActions({ picture, text, className }: { picture: Picture; text: string; className?: string }) {
  const [canShare, setCanShare] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const probe = new File([""], "probe.png", { type: "image/png" });
    setCanShare(!!navigator.canShare?.({ files: [probe] }));
  }, []);

  async function act(share: boolean) {
    setBusy(true);
    try {
      const file = await toFile(picture);
      if (share) {
        await navigator.share({ files: [file], text });
      } else {
        const url = URL.createObjectURL(file);
        const a = Object.assign(document.createElement("a"), { href: url, download: file.name });
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 10_000);
        toast.success("Picture saved", { description: `Look for ${file.name} in your downloads.` });
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") toast.error("That did not work", { description: "Try again, or take a screenshot of the picture." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {canShare && <Button onClick={() => act(true)} disabled={busy} className="flex-1"><Share2Icon />Share</Button>}
      <Button variant={canShare ? "outline" : "default"} onClick={() => act(false)} disabled={busy} className="flex-1"><DownloadIcon />Save picture</Button>
    </div>
  );
}
