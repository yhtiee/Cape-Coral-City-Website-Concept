"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

type Shape = { cx: number; cy: number; rx: number; ry: number };
const round = (cx: number, cy: number, r: number): Shape => ({ cx, cy, rx: r, ry: r });

/** Positions are measured on the 960px badge. The badge itself never changes. */
const parts: { id: string; title: string; text: string; marks: Shape[] }[] = [
  { id: "compass", title: "The compass", text: "Every away trip starts from the middle of it. Our schedule points to each ground from here.", marks: [round(480, 471, 212)] },
  { id: "canals", title: "The canals", text: "More than 400 miles of them run through the city. They are why you can pick out the Cape from space.", marks: [round(480, 471, 322)] },
  { id: "bridge", title: "The bridge", text: "The Cape Coral Bridge opened in 1964, seven years after the city began.", marks: [{ cx: 480, cy: 722, rx: 232, ry: 82 }] },
  { id: "anchors", title: "The anchors", text: "The club is working with the city to make Festival Park its permanent home.", marks: [round(91, 478, 80), round(865, 478, 80)] },
  { id: "est", title: "Est. 2026", text: "The first match kicked off on August 30, 2026.", marks: [round(177, 738, 76), round(790, 738, 76)] },
];

export function BadgeStory() {
  const [id, setId] = useState(parts[0].id);
  const chosen = parts.find((p) => p.id === id)!;

  return (
    <section className="on-canal gutter grid content-center gap-4 bg-canal section-y text-ivory screen lg:grid-cols-2 lg:items-center lg:gap-18">
      <div className="relative w-[min(100%,22svh)] md:w-[min(100%,34svh)] justify-self-center lg:w-[min(100%,82svh,40rem)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/club-badge-960.webp" width={960} height={960} alt="Cape Coral City FC badge: a gold compass star over blue canals and a bridge, with an anchor on each side" className="block h-auto w-full" />
        <svg viewBox="0 0 960 960" aria-hidden className="absolute inset-0 size-full">
          <AnimatePresence>
            {chosen.marks.map((m, i) => (
              <motion.g key={`${id}-${i}`} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                {[{ c: "#0d0c0b", w: 17 }, { c: "#ffffff", w: 9 }].map(({ c, w }) => (
                  <motion.ellipse key={c} {...m} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: [0.4, 0, 0.1, 1] }} />
                ))}
              </motion.g>
            ))}
          </AnimatePresence>
        </svg>
      </div>
      <div className="grid gap-4 lg:gap-[clamp(1rem,4svh,1.75rem)]">
        <h2 className="text-d2">It is all on the badge.</h2>
        <Accordion type="single" value={id} onValueChange={(v) => v && setId(v)} className="border-b border-ivory">
          {parts.map((p) => (
            <AccordionItem key={p.id} value={p.id}>
              <AccordionTrigger className="text-d3">{p.title}</AccordionTrigger>
              <AccordionContent className="max-w-[480px] text-lead">{p.text}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
