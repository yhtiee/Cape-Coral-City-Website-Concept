"use client";

import { useState } from "react";
import { motion } from "motion/react";

import { Rolling } from "@/components/site/rolling";
import { Badge } from "@/components/site/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { site } from "@/lib/data/site";
import { cn } from "@/lib/utils";

/** The order pieces fill in, so the first two already touch. */
const ORDER = [4, 1, 3, 5, 0, 2];
/** The map covers the whole grid at any shape, and each piece shows its own part of it. */
const piece = (i: number) => ({
  backgroundSize: "max(100cqw, 133.4cqh) max(100cqh, 75cqw)",
  backgroundPosition: `calc((100cqw - max(100cqw, 133.4cqh)) / 2 - ${i % 3} * 100cqw / 3) calc((100cqh - max(100cqh, 75cqw)) / 2 - ${Math.floor(i / 3)} * 50cqh)`,
});
const ease = [0.22, 0.8, 0.24, 1] as const;

function Piece({ index, on, delay = 0 }: { index: number; on: boolean; delay?: number }) {
  return (
    <span className="relative overflow-hidden bg-water bg-[url(/map/canals-white.svg)]" style={piece(index)}>
      <motion.span
        className="absolute inset-0 bg-canal bg-[url(/map/canals-ivory.svg)]"
        style={piece(index)}
        initial={false}
        animate={{ clipPath: on ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
        transition={{ duration: 0.7, ease, delay }}
      />
    </span>
  );
}

function TicketMap({ count, className }: { count: number; className?: string }) {
  return (
    <div role="img" aria-label={`A map of the Cape in six pieces, ${count} filled in`} className={cn("grid size-full min-h-28 grid-cols-3 grid-rows-2 gap-1.5 [container-type:size] md:gap-2.5", className)}>
      {Array.from({ length: site.homeMatches }, (_, i) => <Piece key={i} index={i} on={ORDER.indexOf(i) < count} />)}
    </div>
  );
}

/** Choose, check, pay. The last step is switched off in the pitch. */
export function TicketPicker() {
  const [count, setCount] = useState(2);
  const [resident, setResident] = useState(false);
  const [paid, setPaid] = useState(false);

  const each = resident ? site.prices.resident : site.prices.adult;
  const total = count * each;
  const tickets = `${count} home ${count === 1 ? "match" : "matches"}`;
  const step = (by: number) => setCount((c) => Math.min(site.homeMatches, Math.max(1, c + by)));

  return (
    <section className="gutter grid grid-rows-[auto_1fr_auto] gap-4 pt-3 pb-5 screen-first lg:grid-cols-[1fr_minmax(20rem,26rem)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-6 lg:pt-4 lg:pb-8">
      <h1 className="text-d1 lg:col-span-2 lg:text-[clamp(3.5rem,min(6.9vw,16svh),9rem)]">One match is one piece of the Cape.</h1>
      <TicketMap count={count} />

      <div className="grid content-between gap-3">
        <p className="text-lead max-lg:hidden">Last fall had six home matches, so this map has six pieces. Come to them all and you hold the whole map.</p>
        <div className="grid gap-2">
          <p id="matches-label" className="text-d4">Home matches</p>
          <div role="group" aria-labelledby="matches-label" className="flex items-center justify-between border-y-2 border-ink py-2">
            <Button variant="outline" size="step" aria-label="One fewer match" disabled={count === 1} onClick={() => step(-1)}>−</Button>
            <span aria-live="polite"><Rolling value={count} className="font-display text-[clamp(3.5rem,13svh,6.5rem)] leading-[0.92] font-extrabold" /></span>
            <Button variant="outline" size="step" aria-label="One more match" disabled={count === site.homeMatches} onClick={() => step(1)}>+</Button>
          </div>
        </div>

        <Label className="flex min-h-11 cursor-pointer items-center gap-3 text-[17px] leading-6 font-normal">
          <Checkbox checked={resident} onCheckedChange={(v) => setResident(v === true)} />
          I live in Cape Coral, so I pay half.
        </Label>

        <div className="flex items-end justify-between gap-4">
          <p className="text-small text-muted-foreground">{count} {count === 1 ? "match" : "matches"} at ${each}<br />Example prices</p>
          <Rolling value={total} prefix="$" className="font-display text-[clamp(3rem,9svh,4.5rem)] leading-[0.92] font-extrabold" />
        </div>

        <Dialog onOpenChange={(open) => !open && setTimeout(() => setPaid(false), 250)}>
          <DialogTrigger asChild><Button className="w-full">Buy {count === 1 ? "1 ticket" : `${count} tickets`}</Button></DialogTrigger>
          <DialogContent>
            {paid ? (
              <motion.div key="paid" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }} className="grid gap-5">
                <DialogHeader>
                  <DialogTitle>This is your ticket.</DialogTitle>
                  <DialogDescription>Nothing was charged. On the live site, the club&apos;s own payment page opens here, then the ticket lands in the buyer&apos;s email.</DialogDescription>
                </DialogHeader>
                <div className="on-canal grid grid-cols-[1fr_1.4fr] items-stretch bg-canal text-ivory">
                  <div className="flex flex-col justify-between gap-6 p-5">
                    <Badge size={64} />
                    <p><span className="block text-d4">{tickets}</span><span className="text-small">Festival Park, ${total}</span></p>
                  </div>
                  <TicketMap count={count} className="aspect-[4/3] h-auto gap-1 self-center md:gap-1" />
                </div>
                <DialogFooter><DialogClose asChild><Button className="flex-1">Done</Button></DialogClose></DialogFooter>
              </motion.div>
            ) : (
              <>
                <DialogHeader>
                  <DialogTitle>Check your order</DialogTitle>
                  <DialogDescription>Example prices. No money is taken in this concept.</DialogDescription>
                </DialogHeader>
                <dl className="border-t">
                  {[["Tickets", tickets], ["Price", resident ? `$${each} each, Cape Coral resident` : `$${each} each, general admission`], ["Where", "Festival Park"]].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-6 border-b py-3"><dt className="text-muted-foreground">{k}</dt><dd className="text-right font-[650]">{v}</dd></div>
                  ))}
                  <div className="flex items-end justify-between py-4"><dt className="text-d4">Total</dt><dd className="text-d3 tabular-nums">${total}</dd></div>
                </dl>
                {resident && <p className="bg-water px-4 py-3 text-small">Bring ID with a Cape Coral address to the gate.</p>}
                <DialogFooter>
                  <DialogClose asChild><Button variant="outline" className="flex-1">Change it</Button></DialogClose>
                  <Button className="flex-1" onClick={() => setPaid(true)}>Pay ${total}</Button>
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
