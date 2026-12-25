import { Socio } from "@/components/site/socio";
import { TicketPicker } from "@/components/site/ticket-picker";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/data/site";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta("Tickets", "One match is one piece of the Cape. Come to them all and you hold the whole map.");

export default function Tickets() {
  return (
    <>
      <TicketPicker />
      <Socio />
      <section className="gutter grid gap-6 section-y lg:grid-cols-3 lg:gap-12">
        <div className="grid content-start gap-3"><h2 className="text-d3">Getting in</h2><p>Show your ticket on your phone at the gate. Residents bring ID with a Cape Coral address.</p></div>
        <div className="grid content-start justify-items-start gap-3"><h2 className="text-d3">Getting there</h2><p>Festival Park, in the north of the city.</p><Button variant="link" asChild><a href={site.directions}>Get directions</a></Button></div>
        <div className="grid content-start gap-3"><h2 className="text-d3">Sponsors&apos; guests</h2><p>Guests of our sponsors pay half. Ask your host for the link.</p></div>
      </section>
    </>
  );
}
