"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MapPinIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { Badge } from "@/components/site/badge";
import { Crest } from "@/components/site/crest";
import { Drop } from "@/components/site/drop";
import { PosterDialog } from "@/components/site/poster-dialog";
import { Rolling, useNow } from "@/components/site/rolling";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { exampleMatch, findMatch, formatDate, formatScore, groundOf, matches, sayScore, type Match } from "@/lib/data/matches";
import { site } from "@/lib/data/site";
import { homeStage } from "@/lib/home-stage";

const kickoffTime = (match: Match) =>
  new Date(match.kickoff!).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: site.timeZone });

/** The next fixture with a kickoff time, or the sample while the league has not set one. */
const upcoming = (now: number) =>
  matches.filter((m) => m.kickoff && !m.score && Date.parse(m.kickoff) > now - 2 * 3_600_000).sort((a, b) => Date.parse(a.kickoff!) - Date.parse(b.kickoff!))[0] ?? exampleMatch;

function Countdown({ kickoff }: { kickoff: string }) {
  const now = useNow();
  const minutes = now === null ? null : Math.ceil((Date.parse(kickoff) - now) / 60_000);
  if (minutes !== null && minutes <= 0) return <p className="text-d3">Kicked off</p>;
  const parts = [
    { n: Math.floor((minutes ?? 0) / 1440), unit: "day" },
    { n: Math.floor(((minutes ?? 0) % 1440) / 60), unit: "hour" },
    { n: (minutes ?? 0) % 60, unit: "minute" },
  ];
  return (
    <div role="timer" aria-live="off" className={`flex gap-[clamp(1rem,2.4vw,2rem)] transition-opacity duration-300 ${minutes === null ? "opacity-0" : ""}`}>
      {parts.map(({ n, unit }) => (
        <p key={unit} className="flex items-baseline gap-1.5 lg:block">
          <Rolling value={n} className="font-display text-[clamp(1.75rem,8.4svh,4.5rem)] leading-[0.9] font-extrabold max-lg:text-[1.75rem] lg:flex" />
          <span className="text-small">{n === 1 ? unit : `${unit}s`}</span>
        </p>
      ))}
    </div>
  );
}

/** Two badges, a place and a time. The one thing on Home nobody can miss. */
function MatchPanel({ match, played, onView }: { match: Match; played: boolean; onView: (v: string) => void }) {
  const ground = groundOf(match);
  const crest = "size-[clamp(4.5rem,13svh,6rem)] md:size-[clamp(5rem,min(22svh,28vw),14rem)] lg:size-[clamp(6.5rem,min(27svh,14vw),18rem)]";
  const us = { name: site.name, badge: <Badge size={320} large alt={`${site.name} badge`} className={crest} /> };
  const them = { name: match.opponent, badge: <Crest name={match.opponent} src={match.badge} className={crest} /> };
  const won = !played || match.score![0] > match.score![1];
  const [first, second] = match.home ? [us, them] : [them, us];
  const score = match.score && (match.home ? match.score : ([match.score[1], match.score[0]] as [number, number]));

  return (
    <section aria-label={!played ? "Next match" : won ? "Last win" : "Last result"} className="relative isolate flex flex-col justify-between gap-[clamp(0.5rem,2svh,1.75rem)] overflow-hidden bg-gold px-4 py-3 text-ink [--ring:var(--ink)] md:px-10 lg:px-[clamp(2rem,4vw,5rem)] lg:py-[clamp(1.25rem,3.6svh,2.5rem)]">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[url(/map/canals-ink.svg)] bg-[length:170%_auto] bg-[position:62%_38%] opacity-[0.13]" />

      <div className="flex items-center justify-between gap-4">
        <ToggleGroup type="single" value={played ? "played" : "next"} onValueChange={onView} aria-label="Which match" className="flex-nowrap gap-0 [&>*]:border-ink [&>*]:text-ink [&>*:first-child]:rounded-r-none [&>*:last-child]:-ml-px [&>*:last-child]:rounded-l-none [&>[data-state=on]]:border-ink [&>[data-state=on]]:bg-ink [&>[data-state=on]]:text-ivory">
          <ToggleGroupItem value="next">Next match</ToggleGroupItem>
          <ToggleGroupItem value="played">{won ? "Last win" : "Last result"}</ToggleGroupItem>
        </ToggleGroup>
        {match.example && <p className="text-small font-[650]">Sample</p>}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={match.id} initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.34, ease: [0.22, 0.8, 0.24, 1] }} className="flex flex-1 flex-col justify-between gap-[clamp(0.5rem,2svh,1.75rem)]">
          <h2 className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-3 gap-y-2 text-center">
            <span className="justify-self-center">{first.badge}</span>
            {played && score ? (
              <span className="font-display text-[min(24vw,17svh)] leading-[0.8] font-extrabold tracking-tight lg:text-[min(12.5vw,27svh,15rem)]"><span className="sr-only">{sayScore(match)}</span><span aria-hidden>{formatScore(score)}</span></span>
            ) : (
              <span className="text-d3 lg:text-d2">v</span>
            )}
            <span className="justify-self-center">{second.badge}</span>
            <span className="self-start text-d4 text-balance">{first.name}</span>
            <span />
            <span className="self-start text-d4 text-balance">{second.name}</span>
          </h2>

          <div className="grid gap-[clamp(0.375rem,1.4svh,0.875rem)]">
            <p className="flex items-center gap-2 text-d2 max-md:text-d3"><MapPinIcon aria-hidden className="size-[0.72em] shrink-0" strokeWidth={2.4} />{ground.name}</p>
            <p className="text-lead md:text-d4"><time dateTime={match.kickoff ?? match.date}><span className="lg:hidden">{formatDate(match.date)}</span><span className="max-lg:hidden">{formatDate(match.date, true)}</span>{match.kickoff && ` at ${kickoffTime(match)}`}</time>{ground.miles === 0 && ", Cape Coral, Florida"}</p>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-t-2 border-ink pt-[clamp(0.625rem,2svh,1.25rem)]">
            {played ? <p className="max-w-[16rem] text-lead max-lg:hidden">{match.id === "premier" ? "We ended our first season at home with a win." : sayScore(match)}</p> : <Countdown kickoff={match.kickoff!} />}
            <div className="flex flex-wrap items-center gap-x-5">
              {played ? (
                <PosterDialog match={match} kind="result"><Button variant="dark">Share the result</Button></PosterDialog>
              ) : (
                <>
                  <Button variant="dark" asChild><Link href="/tickets/">Buy tickets</Link></Button>
                  <PosterDialog match={match}><Button variant="link" className="text-ink">Get the poster</Button></PosterDialog>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

/** The first screen: who we are on the left, the match on the right. */
export function HomeLead() {
  const [view, setView] = useState<{ match: Match; played: boolean }>({ match: exampleMatch, played: false });

  useEffect(() => {
    const now = new Date();
    const { stage, match } = homeStage(now);
    if (stage === "result" && match) setView({ match, played: true });
    else setView({ match: upcoming(now.getTime()), played: false });
  }, []);

  const change = (v: string) => {
    if (v === "next") setView({ match: upcoming(Date.now()), played: false });
    if (v === "played") setView({ match: findMatch("premier"), played: true });
  };

  return (
    <>
      <div data-screen className="grid grid-rows-[auto_1fr] screen-first lg:grid-cols-[1fr_1.08fr] lg:grid-rows-1">
        <section className="gutter flex flex-col justify-between gap-2 pt-1 pb-3 lg:gap-6 lg:pt-4 lg:pb-[clamp(1.25rem,3.6svh,2.5rem)]">
          <h1 className="text-d1 lg:text-[clamp(3.5rem,min(9.9vw,21.5svh),13rem)]">You can see the Cape from space.</h1>
          <div className="grid gap-[clamp(0.75rem,2.6svh,1.5rem)]">
            <p className="max-w-[30rem] text-lead max-lg:hidden">Now come and see its soccer club. {site.name} started in 2026, and tryouts for next season open in January.</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-6">
              <Button variant="outline" className="max-sm:px-4" asChild><Link href="/join/">Register for tryouts</Link></Button>
              <Button variant="link" asChild><Link href="/schedule/">See the schedule</Link></Button>
            </div>
          </div>
        </section>
        <MatchPanel {...view} onView={change} />
      </div>
      <Drop ending="One pitch, with a space on it" />
    </>
  );
}
