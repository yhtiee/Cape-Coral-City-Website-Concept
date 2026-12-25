import Link from "next/link";

import { Badge } from "@/components/site/badge";
import { Button } from "@/components/ui/button";
import { nav, site } from "@/lib/data/site";

export function SiteFooter() {
  return (
    <footer>
      <div className="mx-4 flex flex-wrap items-center gap-x-8 gap-y-2 border-t py-6 md:mx-10 lg:mx-16">
        <p className="text-small text-muted-foreground">Main sponsor</p>
        <p className="text-d4">{site.sponsor}</p>
        <Button variant="link" asChild>
          <Link href="/join/#sponsor">Put your business here</Link>
        </Button>
      </div>
      <div className="gutter grid gap-x-8 gap-y-4 border-t py-8 lg:grid-cols-[auto_1fr_auto] lg:items-center">
        <Badge size={96} alt={`${site.name} badge`} />
        <ul className="flex flex-wrap gap-x-7 gap-y-1 font-[650]">
          {nav.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:decoration-2">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <Button variant="link" asChild className="justify-self-start">
          <a href={site.instagram}>Follow on Instagram</a>
        </Button>
      </div>
      <p className="gutter border-t bg-water py-4 text-small text-balance lg:text-center">
        Website concept by <a href={site.author.url} className="underline underline-offset-2">{site.author.name}</a>. Not the official club site.
      </p>
    </footer>
  );
}
