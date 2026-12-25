import Link from "next/link";

import { BadgeStory } from "@/components/site/badge-story";
import { Cut } from "@/components/site/cut";
import { Button } from "@/components/ui/button";
import { findMatch, formatDate, formatScore, sayScore } from "@/lib/data/matches";
import { site } from "@/lib/data/site";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta("About the club", "Why Cape Coral City FC started, what its badge means and how the first season went.");

const moments = [
  { id: "clearwater", title: "First match", note: "Clearwater Chargers SC", water: 6 },
  { id: "benfica", title: "First win", note: "Benfica Residential Academy, in the club's first match at Festival Park", water: 9 },
  { id: "premier", title: "Last home match of the season", note: "Florida Premier FC", water: 2 },
];

export default function About() {
  return (
    <>
      <section className="gutter grid gap-4 pt-4 pb-8 lg:grid-cols-12 lg:gap-x-6 lg:pb-12">
        {/* Real words, credited. Check the spelling of his name with the club before sending. */}
        <h1 className="text-d1 lg:col-span-8 lg:-ml-[0.08em]">&ldquo;The talent is here.&rdquo;</h1>
        <div className="lg:col-span-4 lg:self-end lg:pb-2">
          <p className="text-lead">Cape Coral had plenty of soccer for kids and no club for the young adults they became. Julian Nasser has lived here for 25 years. In 2026 he helped start one.</p>
          <p className="mt-3 text-small text-muted-foreground">
            Co-founder Julian Nasser, talking to <a className="underline underline-offset-2" href="https://www.wgcu.org/human-interest/2026-07-20/cape-coral-rides-soccer-wave-with-new-semi-pro-club">WGCU News</a>, July 2026
          </p>
        </div>
      </section>

      <BadgeStory />

      <section className="gutter grid content-center gap-[clamp(1.25rem,4.5svh,3rem)] section-y">
        <h2 className="text-d2">One season in.</h2>
        <ol className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:gap-6">
          {moments.map(({ id, title, note, water }) => {
            const match = findMatch(id);
            return (
              <li key={id} className="group">
                <p className="border-t-2 border-ink pt-2 pb-3 lg:pb-5"><time dateTime={match.date}>{formatDate(match.date).split(", ")[1]}</time></p>
                <Cut label={sayScore(match)} water={water} zoom={760} className="text-[min(27vw,18svh)] lg:text-[min(220px,15vw,28svh)]">{formatScore(match.score!)}</Cut>
                <h3 className="mt-3 text-d4">{title}</h3>
                <p className="mt-1 text-small text-muted-foreground">{note}</p>
              </li>
            );
          })}
          <li className="flex flex-col justify-between gap-3 bg-gold p-4 lg:p-6">
            <p>{site.tryouts}</p>
            <p className="font-display text-[clamp(3.5rem,14svh,6.5rem)] leading-[0.8] font-extrabold">You?</p>
            <Button variant="dark" className="w-full px-2" asChild><Link href="/join/">Register for tryouts</Link></Button>
          </li>
        </ol>
      </section>

      <section className="gutter grid gap-5 bg-water section-y lg:grid-cols-2 lg:gap-18">
        <h2 className="text-d2">Where we play.</h2>
        <div className="grid content-end justify-items-start gap-4">
          <p className="max-w-[520px] text-lead">We play in the United Premier Soccer League, a national league with more than 300 clubs. We are in its Premier Division, Florida West, against clubs from Tampa to Fort Myers. Around 30 players made the first squad.</p>
          <div className="flex flex-wrap gap-x-7 gap-y-2">
            <Button variant="outline" asChild><Link href="/schedule/">See every trip</Link></Button>
            <Button variant="link" asChild><Link href="/team/">Meet the team</Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}
