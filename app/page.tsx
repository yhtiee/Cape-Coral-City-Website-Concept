import Link from "next/link";

import { Cut } from "@/components/site/cut";
import { HomeLead } from "@/components/site/home-lead";
import { Pitch } from "@/components/site/pitch";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/data/site";
import { cn } from "@/lib/utils";

/** Home goes down as you scroll. The height on the left is the only marker. */
function Height({ at, blue = false, fill = true, children }: { at: string; blue?: boolean; fill?: boolean; children: React.ReactNode }) {
  return (
    <section className={cn("gutter grid content-center gap-5 section-y lg:grid-cols-[180px_1fr] lg:gap-0", fill && "screen", blue && "on-canal bg-canal text-ivory")}>
      <p className="flex items-center gap-3 text-d4 after:h-px after:flex-1 after:bg-current after:opacity-45 lg:flex-col lg:items-start lg:after:h-auto lg:after:min-h-[120px] lg:after:w-px">{at}</p>
      {children}
    </section>
  );
}

export default function Home() {
  const prices = [
    { name: "General admission", price: `$${site.prices.adult}` },
    { name: "Cape Coral residents", price: `$${site.prices.resident}` },
    { name: "Socio, the whole season", note: "Price set by the club" },
  ];

  return (
    <>
      <HomeLead />

      <Height at="30,000 feet">
        <div className="grid gap-7 lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-18">
          <div className="grid justify-items-start gap-6">
            <h2 className="text-d2">Pick a number. We cut it from the canals.</h2>
            <p className="max-w-[460px] text-lead">Type your name and a number, choose your stretch of water, and post the card. No two pieces of the Cape look the same.</p>
            <Button variant="outline" asChild><Link href="/number/">Make my number</Link></Button>
          </div>
          <Link href="/number/" tabIndex={-1} aria-hidden className="group flex justify-center">
            <Cut label="Number 26, cut from the canals" water={2} zoom={1240} className="text-[min(80vw,38svh)] lg:text-[min(37.5rem,40vw,72svh)]">26</Cut>
          </Link>
        </div>
      </Height>

      <Height at="300 feet" blue>
        <div className="grid gap-[clamp(1.25rem,4svh,2.5rem)]">
          <div className="flex flex-wrap items-end justify-between gap-x-18 gap-y-4">
            <h2 className="max-w-[760px] lg:max-w-none text-d2">There is a space on this pitch.</h2>
            <Button variant="outline" asChild><Link href="/join/">Choose your position</Link></Button>
          </div>
          <Pitch upright className="mx-auto h-[min(50svh,34rem)] w-auto md:hidden" />
          <Pitch className="mx-auto hidden max-h-[min(62svh,40rem)] md:block" />
        </div>
      </Height>

      <Height at="On the grass" fill={false}>
        <div className="grid gap-8 lg:grid-cols-[6fr_5fr] lg:items-end lg:gap-18">
          <div className="grid justify-items-start gap-6">
            <h2 className="text-d2">Ten dollars gets you this close.</h2>
            <p className="max-w-[480px] text-lead">Home matches are at Festival Park. Cape Coral residents pay half. Prices here are examples.</p>
            <Button variant="outline" asChild><Link href="/tickets/">See tickets</Link></Button>
          </div>
          <ul className="border-b-2 border-ink">
            {prices.map(({ name, price, note }) => (
              <li key={name} className="border-t-2 border-ink">
                <Link href="/tickets/" className="flex items-center justify-between gap-4 py-[clamp(0.75rem,2.6svh,1.25rem)] no-underline transition-[padding,background-color] duration-300 ease-flow hover:bg-water hover:px-4">
                  <span className="text-d4">{name}</span>
                  {price ? <span className="text-d3 tabular-nums">{price}</span> : <span className="text-small">{note}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Height>
    </>
  );
}
