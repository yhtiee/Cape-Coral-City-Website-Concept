import { AwayChart } from "@/components/site/away-chart";
import { CalendarButton } from "@/components/site/calendar-button";
import { PosterDialog } from "@/components/site/poster-dialog";
import { PosterPair } from "@/components/site/poster-pair";
import { Results } from "@/components/site/results";
import { Button } from "@/components/ui/button";
import { findMatch } from "@/lib/data/matches";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta("Schedule and results", "Every match of the first season, and how far each one was from the Cape.");

export default function Schedule() {
  return (
    <>
      <AwayChart />

      <section className="gutter grid gap-6 border-b section-y lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="grid gap-3">
          <h2 className="text-d2">Spring is not out yet.</h2>
          <p className="max-w-[560px] text-lead">Add our calendar once. When the league sets the spring matches, they appear in your phone with the kickoff time and directions.</p>
        </div>
        <CalendarButton />
      </section>

      <section className="gutter section-y">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h2 className="text-d3">Fall 2026</h2>
          <p className="text-small text-muted-foreground">Scores show the Cape first.</p>
        </div>
        <Results />
      </section>

      <section className="gutter grid content-center gap-7 bg-water section-y screen lg:grid-cols-2">
        <div className="grid content-center justify-items-start gap-4">
          <h2 className="text-d2">Every match makes its own poster.</h2>
          <p className="max-w-[460px] text-lead">The opponent, the date and the direction fill themselves in. Save it, post it, bring somebody.</p>
          <PosterDialog match={findMatch("premier")}><Button variant="outline">Open a poster</Button></PosterDialog>
        </div>
        <PosterPair />
      </section>
    </>
  );
}
