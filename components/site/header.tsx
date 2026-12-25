"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MenuIcon } from "lucide-react";
import { motion } from "motion/react";

import { Badge } from "@/components/site/badge";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { nav, site } from "@/lib/data/site";
import { cn } from "@/lib/utils";

/** Pages that open on a blue field, so the header joins it. */
const BLUE = ["/schedule", "/join"];

export function SiteHeader() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);
  const blue = BLUE.includes(path);
  const current = (href: string) => (href.replace(/\/$/, "") || "/") === path;

  return (
    <header className={cn("gutter flex h-(--top) items-center gap-8 transition-colors duration-500 ease-flow", blue && "on-canal bg-canal text-ivory")}>
      <Link href="/" className="mr-auto flex items-center gap-3 text-d4 no-underline">
        <Badge />
        {site.name}
      </Link>

      <nav aria-label="Main" className="hidden gap-9 lg:flex">
        {nav.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={current(href) ? "page" : undefined} className="group relative py-3 text-base font-[650] no-underline">
            {label}
            <span className={cn("absolute inset-x-0 bottom-1.5 h-0.5 origin-left scale-x-0 bg-current transition-transform duration-300 ease-flow", !current(href) && "group-hover:scale-x-100")} />
            {current(href) && <motion.span layoutId="nav-line" className="absolute inset-x-0 bottom-1.5 h-0.5 bg-current" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
          </Link>
        ))}
      </nav>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger className="-mr-3 grid size-12 place-items-center lg:hidden" aria-label="Open menu">
          <MenuIcon className="size-7" />
        </SheetTrigger>
        <SheetContent aria-describedby={undefined}>
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <nav aria-label="Menu" className="grid gap-1 px-4 pt-6 pb-10">
            {[{ href: "/", label: "Home" }, ...nav].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={current(href) ? "page" : undefined}
                className="py-1.5 text-d2 no-underline aria-[current=page]:text-gold"
              >
                {label}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
