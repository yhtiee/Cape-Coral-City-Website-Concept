import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="gutter grid justify-items-start gap-6 pt-5 pb-24 lg:pt-7">
      <h1 className="text-d1">That one went out of play.</h1>
      <p className="max-w-[460px] text-lead">There is no page at this address. The schedule and tickets are a tap away.</p>
      <div className="flex flex-wrap gap-x-6 gap-y-2"><Button asChild><Link href="/">Back to Home</Link></Button><Button variant="link" asChild><Link href="/schedule/">See the schedule</Link></Button></div>
    </section>
  );
}
