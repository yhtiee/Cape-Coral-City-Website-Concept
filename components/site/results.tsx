"use client";

import { useState } from "react";
import { ImageIcon } from "lucide-react";

import { Bearing } from "@/components/site/bearing";
import { PosterDialog } from "@/components/site/poster-dialog";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mapLink } from "@/lib/data/grounds";
import { formatDate, formatScore, groundOf, matches, sayScore, type Match } from "@/lib/data/matches";

function Score({ match }: { match: Match }) {
  return (
    <span className="font-display text-[clamp(1.625rem,4.2svh,2.5rem)] leading-none font-extrabold tabular-nums">
      <span className="sr-only">{sayScore(match)}</span>
      <span aria-hidden>{match.score ? formatScore(match.score) : "–"}</span>
    </span>
  );
}

function PosterButton({ match }: { match: Match }) {
  return (
    <PosterDialog match={match}>
      <Button variant="ghost" size="icon" className="lg:size-9" aria-label={`Poster for ${match.opponent}`}><ImageIcon /></Button>
    </PosterDialog>
  );
}

/** By month, with a month of one match joined to the next, so each group fits a phone screen. */
const months = matches.reduce<{ label: string; list: Match[] }[]>((groups, match) => {
  const label = new Date(`${match.date}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", timeZone: "UTC" });
  const last = groups.at(-1);
  if (last && last.label.endsWith(label)) last.list.push(match);
  else if (last && last.list.length === 1) { last.label = `${last.label} and ${label}`; last.list.push(match); }
  else groups.push({ label, list: [match] });
  return groups;
}, []);

export function Results() {
  const [month, setMonth] = useState(months.at(-1)!.label);
  const shown = months.find((m) => m.label === month)!;

  return (
    <>
      <div className="hidden lg:block">
        <Table>
          <TableHeader>
            <TableRow className="[&>th]:py-2">
              <TableHead className="w-[11%]">Date</TableHead>
              <TableHead className="w-[25%]">Opponent</TableHead>
              <TableHead className="w-[9%]">Where</TableHead>
              <TableHead className="w-[20%] max-xl:hidden">Ground</TableHead>
              <TableHead className="w-[23%]">From the Cape</TableHead>
              <TableHead className="w-[7%]">Score</TableHead>
              <TableHead className="w-[5%] pr-0 text-right">Poster</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {matches.map((match) => {
              const ground = groundOf(match);
              return (
                <TableRow key={match.id} className="h-[clamp(2.25rem,6svh,3.75rem)] hover:bg-water/60 [&>*]:py-0">
                  <TableCell className="text-small whitespace-nowrap text-muted-foreground"><time dateTime={match.date}>{formatDate(match.date)}</time></TableCell>
                  <th scope="row" className="pr-4 text-left text-d4 whitespace-nowrap">{match.opponent}</th>
                  <TableCell className="text-small text-muted-foreground">{match.home ? "Home" : "Away"}</TableCell>
                  <TableCell className="text-small whitespace-nowrap max-xl:hidden"><a href={mapLink(ground)} aria-label={`Directions to ${ground.name}`} className="underline decoration-edge underline-offset-4 hover:decoration-current">{ground.name}</a></TableCell>
                  <TableCell className="text-small whitespace-nowrap"><span className="flex items-center gap-2.5"><Bearing ground={ground} />{ground.direction}</span></TableCell>
                  <TableCell><Score match={match} /></TableCell>
                  <TableCell className="pr-0 text-right"><PosterButton match={match} /></TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <div className="lg:hidden">
        <ToggleGroup type="single" value={month} onValueChange={(v) => v && setMonth(v)} aria-label="Month" className="mb-1">
          {months.map(({ label }) => <ToggleGroupItem key={label} value={label}>{label}</ToggleGroupItem>)}
        </ToggleGroup>
        <ol key={month} className="animate-in duration-300 ease-flow fade-in-0 slide-in-from-right-3">
          {shown.list.map((match) => {
            const ground = groundOf(match);
            return (
              <li key={match.id} className="grid grid-cols-[1fr_auto_auto] items-center gap-x-3 border-b py-2">
                <div className="min-w-0">
                  <p className="text-small text-muted-foreground"><time dateTime={match.date}>{formatDate(match.date)}</time>, {match.home ? "home" : "away"}</p>
                  <h3 className="text-d4">{match.opponent}</h3>
                  <p className="text-small"><a href={mapLink(ground)} aria-label={`Directions to ${ground.name}`} className="underline decoration-edge underline-offset-4">{ground.town === "Cape Coral" ? ground.name : `${ground.town}, ${ground.miles} miles`}</a></p>
                </div>
                <Score match={match} />
                <PosterButton match={match} />
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
