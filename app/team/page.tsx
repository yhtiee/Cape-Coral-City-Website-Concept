import Link from "next/link";

import { Cut } from "@/components/site/cut";
import { Button } from "@/components/ui/button";
import { squad } from "@/lib/data/squad";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta("Team", "The first team. Every number is cut from a different stretch of the city's canals.");

const first = squad.flatMap((s) => s.numbers as readonly number[]);

export default function Team() {
  return (
    <>
      <section className="gutter grid gap-4 pt-4 pb-8 lg:grid-cols-12 lg:gap-x-6 lg:pb-12">
        <h1 className="text-d1 lg:col-span-8">Every number is a piece of the Cape.</h1>
        <p className="text-lead lg:col-span-4 lg:self-end lg:pb-2">Each one is cut from a different stretch of the city&apos;s canals. No two look alike, so no two players do either.</p>
      </section>

      <div className="gutter pb-8 lg:pb-12">
        {squad.map(({ line, numbers }) => (
          <section key={line} className="grid gap-4 border-t-2 border-ink pt-4 pb-8 lg:grid-cols-[180px_1fr] lg:gap-0 lg:pt-6 lg:pb-10">
            <h2 className="text-d3">{line}</h2>
            <ul className="grid grid-cols-3 gap-x-4 gap-y-6 md:grid-cols-5 lg:gap-x-6">
              {numbers.map((n) => (
                <li key={n} className="group">
                  <Cut label={`Number ${n}`} water={first.indexOf(n)} zoom={760} className="text-[min(32vw,22svh)] md:text-[min(236px,16.6vw,32svh)]">{n}</Cut>
                  <h3 className="mt-2 text-d4">Player name</h3>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="border-t pt-4 text-small text-muted-foreground">Sample numbers. Real names go up when each player agrees.</p>
      </div>

      <section className="on-canal gutter grid content-center gap-8 bg-canal section-y text-ivory lg:grid-cols-2">
        <div className="grid content-center justify-items-start gap-5">
          <h2 className="text-d2">Now yours.</h2>
          <p className="max-w-[440px] text-lead">The Cape has more numbers than players. Take one, put your name on it and post it.</p>
          <Button asChild><Link href="/number/">Make my number</Link></Button>
        </div>
        <div className="flex justify-center"><Cut label="Number 33 cut from the canal map" tone="ivory" water={13} zoom={1100} className="text-[min(70vw,36svh)] lg:text-[min(520px,38vw,66svh)]">33</Cut></div>
      </section>
    </>
  );
}
