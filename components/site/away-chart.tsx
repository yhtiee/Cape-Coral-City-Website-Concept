"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { PosterDialog } from "@/components/site/poster-dialog";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { awayTrips, formatDate, formatScore, groundOf, sayScore } from "@/lib/data/matches";

const HOME = { x: 400, y: 640 };
const SCALE = 5.6; // chart units per mile
const rad = (deg: number) => (deg * Math.PI) / 180;
const at = (bearing: number, miles: number) => ({
  x: Math.round(HOME.x + Math.sin(rad(bearing)) * miles * SCALE),
  y: Math.round(HOME.y - Math.cos(rad(bearing)) * miles * SCALE),
});

const trips = awayTrips.map((match) => {
  const ground = groundOf(match);
  return { match, ground, ...at(ground.bearing ?? 0, ground.miles) };
});

const ring = (miles: number, from: number, to: number) => {
  const a = at(from, miles), b = at(to, miles), r = miles * SCALE;
  return `M${a.x} ${a.y}A${r} ${r} 0 0 1 ${b.x} ${b.y}`;
};
const RINGS = [{ miles: 25, to: 78 }, { miles: 50, to: 78 }, { miles: 75, to: 45 }, { miles: 100, to: 32 }];
const ease = [0.22, 0.8, 0.24, 1] as const;

/** Last fall's away grounds, each at its true direction and distance from the Cape. */
export function AwayChart() {
  const [id, setId] = useState(trips[trips.length - 1].match.id);
  const chosen = trips.find((t) => t.match.id === id)!;
  const total = Math.round((trips.reduce((sum, t) => sum + t.ground.miles, 0) * 2) / 100) * 100;

  return (
    <section className="on-canal gutter grid grid-rows-[auto_minmax(13rem,1fr)] gap-3 bg-canal pt-3 pb-4 text-ivory screen-first lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-rows-1 lg:gap-10 lg:pt-4 lg:pb-8">
      <div className="grid min-w-0 content-between gap-[clamp(0.75rem,2.6svh,1.75rem)]">
        <h1 className="text-d1">Six away trips. About {total} miles.</h1>
        <p className="max-w-[540px] text-lead max-lg:hidden">
          That was our first fall season, there and back in straight lines. Every ground sits where it really is from the Cape. Pick a trip.
        </p>
        <ToggleGroup type="single" value={id} onValueChange={(v) => v && setId(v)} aria-label="Away trips" className="max-lg:-mx-4 max-lg:flex-nowrap max-lg:overflow-x-auto max-lg:px-4 max-lg:[scrollbar-width:none]">
          {[...trips].reverse().map(({ match, ground }) => (
            <ToggleGroupItem key={match.id} value={match.id} className="shrink-0 lg:px-3">{ground.town}</ToggleGroupItem>
          ))}
        </ToggleGroup>
        <div aria-live="polite" className="max-w-[560px] border-t border-ivory pt-3">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.24, ease }} className="grid grid-cols-[1fr_auto] items-end gap-x-6 gap-y-1">
              <p className="text-d3">{chosen.match.opponent}</p>
              <p className="col-start-2 row-span-2 row-start-1 font-display text-[clamp(2.75rem,9svh,4.5rem)] leading-[0.8] font-extrabold tabular-nums">
                <span className="sr-only">{sayScore(chosen.match)}</span>
                <span aria-hidden>{formatScore(chosen.match.score!)}</span>
              </p>
              <p>{formatDate(chosen.match.date)}. {chosen.ground.direction}</p>
            </motion.div>
          </AnimatePresence>
          <PosterDialog match={chosen.match}><Button variant="link">See this trip&apos;s poster</Button></PosterDialog>
        </div>
      </div>

      <svg viewBox="-60 20 760 705" role="img" aria-label="A chart of the six away grounds, each drawn in its true direction and distance from Cape Coral" className="block size-full min-h-0 [contain:size]">
        <g fill="none" stroke="currentColor" strokeOpacity=".38" strokeWidth="1.2">
          {RINGS.map((r) => <path key={r.miles} d={ring(r.miles, -52, r.to)} />)}
        </g>
        <g fill="currentColor" className="stroke-canal text-[34px] md:text-[19px]" strokeWidth="6" paintOrder="stroke">
          {RINGS.map((r) => { const p = at(22, r.miles); return <text key={r.miles} x={p.x} y={p.y + 5}>{r.miles === 25 ? "25 miles" : r.miles}</text>; })}
        </g>
        {trips.map((t) => <line key={t.match.id} x1={HOME.x} y1={HOME.y} x2={t.x} y2={t.y} stroke="currentColor" strokeWidth="1.5" />)}
        <motion.path key={id} d={`M${HOME.x} ${HOME.y}L${chosen.x} ${chosen.y}`} fill="none" className="stroke-gold" strokeWidth="5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, ease }} />
        {trips.map(({ match, ground, x, y }) => {
          const on = match.id === id;
          const left = ground.label === "left";
          return (
            <g key={match.id} onClick={() => setId(match.id)} className={`cursor-pointer transition-colors duration-300 ${on ? "text-gold" : "text-ivory"}`} fill="currentColor">
              <circle cx={x} cy={y} r="26" fill="transparent" />
              <motion.circle cx={x} cy={y} initial={false} animate={{ r: on ? 11 : 6 }} transition={{ type: "spring", stiffness: 300, damping: 18, delay: on ? 0.5 : 0 }} />
              <text x={x + (left ? -17 : 17)} y={y + 8} textAnchor={left ? "end" : "start"} className="stroke-canal font-display text-[46px] font-bold md:text-[30px]" strokeWidth="7" paintOrder="stroke">
                <tspan className="md:hidden">{ground.town}</tspan>
                <tspan className="hidden md:inline">{match.opponent}</tspan>
              </text>
            </g>
          );
        })}
        <image href="/images/club-badge-320.webp" x={HOME.x - 55} y={HOME.y - 55} width="110" height="110" />
        <g transform="translate(-10 640)" fill="currentColor">
          <path d="M0-34 8 0 0-6-8 0Z" />
          <text y="34" textAnchor="middle" className="font-display text-[34px] font-bold md:text-[24px]">North</text>
        </g>
      </svg>
    </section>
  );
}
