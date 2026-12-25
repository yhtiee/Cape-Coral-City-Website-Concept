"use client";

import { useState } from "react";

import { Badge } from "@/components/site/badge";
import { Cut } from "@/components/site/cut";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

function SocioCard({ name, number, className }: { name: string; number: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`A Socio card for ${name}, number ${number}, with the canal map and the club badge`}
      className={cn("@container group relative aspect-[1.586] w-full max-w-[min(35rem,62svh)] lg:max-w-[min(38rem,100svh)] overflow-hidden rounded-md bg-canal-deep bg-[url(/map/canals-ivory.svg)] bg-[length:86%_auto] bg-[position:100%_50%] bg-no-repeat text-ink", className)}
    >
      <div className="absolute inset-y-0 left-0 flex w-[38%] flex-col justify-between bg-gold p-[5cqw]">
        <Cut label="" tone="ink" water={4} zoom={420} className="text-[34cqw] tracking-tighter">{number}</Cut>
        <p>
          <span className="block font-display text-[7.4cqw] leading-none font-extrabold [overflow-wrap:anywhere]">{name}</span>
          <span className="text-[3.4cqw] leading-tight">Socio, 2027</span>
        </p>
      </div>
      <Badge size={100} large className="absolute right-[5cqw] bottom-[5cqw] size-[18cqw]" />
    </div>
  );
}

export function Socio() {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [asked, setAsked] = useState(false);
  const card = { name: name.trim() || "Your name", number: number || "7" };

  return (
    <section className="on-canal gutter grid content-center gap-7 bg-canal section-y text-ivory lg:min-h-[min(100svh,50rem)] lg:grid-cols-2 lg:gap-18">
      <div className="grid content-center justify-items-start gap-4">
        <h2 className="text-d2">Or hold the whole map.</h2>
        <p className="max-w-[480px] text-lead">Socio is Spanish for member. One payment covers every home match, and your card carries the full map with your own number cut from it.</p>
        <Dialog onOpenChange={(open) => !open && setTimeout(() => setAsked(false), 250)}>
          <DialogTrigger asChild><Button variant="outline">Make my Socio card</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{asked ? "That is your card." : "Your Socio card"}</DialogTitle>
              <DialogDescription>
                {asked ? "Nothing was sent. On the live site, this opens a chat with the club about price and perks." : "Type your name and pick a number."}
              </DialogDescription>
            </DialogHeader>
            <SocioCard {...card} className="mx-auto" />
            {asked ? (
              <DialogFooter><DialogClose asChild><Button className="flex-1">Done</Button></DialogClose></DialogFooter>
            ) : (
              <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); setAsked(true); }}>
                <div className="grid grid-cols-[1fr_96px] gap-3">
                  <div className="grid gap-1.5"><Label htmlFor="socio-name">Name</Label><Input id="socio-name" maxLength={16} autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} /></div>
                  <div className="grid gap-1.5"><Label htmlFor="socio-number">Number</Label><Input id="socio-number" inputMode="numeric" maxLength={2} value={number} onChange={(e) => setNumber(e.target.value.replace(/\D/g, ""))} /></div>
                </div>
                <Button type="submit">Ask to be a Socio</Button>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </div>
      <SocioCard {...card} className="justify-self-center" />
    </section>
  );
}
