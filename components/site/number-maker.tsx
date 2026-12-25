"use client";

import { useMemo, useState } from "react";
import { PaletteIcon, WavesIcon } from "lucide-react";

import { PictureActions, PictureCanvas } from "@/components/site/picture";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cardTones, numberCard } from "@/lib/draw";

/** The stretches that suit big numbers best, in the order they come up. */
const WATERS = [1, 0, 13, 4, 15, 11, 3, 17];

export function NumberMaker() {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("26");
  const [water, setWater] = useState(0);
  const [tone, setTone] = useState(0);

  const picture = useMemo(
    () => numberCard({ name, number, water: WATERS[water % WATERS.length], tone: cardTones[tone % cardTones.length] }),
    [name, number, water, tone]
  );

  return (
    <section className="gutter grid content-start gap-4 pt-3 pb-5 screen-first lg:grid-cols-[1fr_auto] lg:gap-18 lg:pt-4 lg:pb-8">
      <div className="contents lg:order-1 lg:grid lg:content-center lg:gap-[clamp(0.875rem,3svh,1.5rem)]">
        <h1 className="text-d1">Make your number.</h1>
        <p className="max-w-[520px] text-lead max-lg:hidden">The Cape has more numbers than players. Take one, and we cut it from the city&apos;s canals.</p>
        <form className="order-2 grid gap-3 lg:order-none lg:max-w-[520px]" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-[1fr_96px] gap-3">
            <div className="grid gap-1.5"><Label htmlFor="card-name">Name</Label><Input id="card-name" maxLength={16} autoComplete="given-name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} /></div>
            <div className="grid gap-1.5"><Label htmlFor="card-number">Number</Label><Input id="card-number" inputMode="numeric" maxLength={2} value={number} onChange={(e) => setNumber(e.target.value.replace(/\D/g, ""))} /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={() => setWater((w) => w + 1)} className="px-3"><WavesIcon />Move the water</Button>
            <Button variant="outline" onClick={() => setTone((t) => t + 1)} className="px-3"><PaletteIcon />Change color</Button>
          </div>
        </form>
        <PictureActions picture={picture} text="My number, cut from the canals of Cape Coral" className="hidden max-w-[520px] lg:flex" />
        <p className="hidden text-small text-muted-foreground lg:block">Your name stays on this device. We do not store it or send it anywhere.</p>
      </div>
      <div className="contents lg:order-2 lg:block">
        <PictureCanvas picture={picture} className="order-1 mx-auto h-[max(9.5rem,calc(100svh-var(--top)-24.5rem))] max-h-[36rem] w-auto lg:h-[calc(min(100svh,56rem)-var(--top)-3rem)] lg:max-h-none" />
        <PictureActions picture={picture} text="My number, cut from the canals of Cape Coral" className="order-3 lg:hidden" />
        <p className="order-4 text-small text-muted-foreground lg:hidden">Your name stays on this device. We do not store it or send it anywhere.</p>
      </div>
    </section>
  );
}
