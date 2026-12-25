"use client";

import { useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { site } from "@/lib/data/site";
import { positions } from "@/lib/data/squad";
import { cn } from "@/lib/utils";

const ease = [0.22, 0.8, 0.24, 1] as const;
const phone = (message: string) => z.string().trim().refine((v) => v.replace(/\D/g, "").length >= 10, message);

const schema = z
  .object({
    name: z.string().trim().min(2, "Enter your full name."),
    email: z.email("Enter an email address, such as sam@example.com."),
    phone: phone("Enter a phone number with an area code."),
    year: z.string().regex(/^(19[4-9]\d|20[01]\d|202[0-6])$/, "Enter four digits, such as 2004."),
    club: z.string().trim(),
    minor: z.boolean(),
    guardianName: z.string().trim(),
    guardianPhone: z.string().trim(),
  })
  .superRefine((v, ctx) => {
    if (!v.minor) return;
    if (v.guardianName.length < 2) ctx.addIssue({ code: "custom", path: ["guardianName"], message: "Enter your parent or guardian's name." });
    if (v.guardianPhone.replace(/\D/g, "").length < 10) ctx.addIssue({ code: "custom", path: ["guardianPhone"], message: "Enter their phone number with an area code." });
  });

type Values = z.infer<typeof schema>;
const EMPTY: Values = { name: "", email: "", phone: "", year: "", club: "", minor: false, guardianName: "", guardianPhone: "" };

type TextName = Exclude<keyof Values, "minor">;

function Marks({ upright }: { upright: boolean }) {
  return (
    <svg viewBox={upright ? "0 0 680 960" : "0 0 1050 680"} preserveAspectRatio="none" aria-hidden className={cn("absolute inset-0 size-full", upright ? "md:hidden" : "hidden md:block")}>
      <g fill="none" stroke="currentColor" strokeWidth="2.5">
        {upright ? (
          <><path d="M2 2h676v956H2zM2 480h676" /><circle cx="340" cy="480" r="92" /><path d="M140 2v150h400V2M246 2v52h188V2M140 958V808h400v150M246 958v-52h188v52" /></>
        ) : (
          <><path d="M2 2h1046v676H2zM525 2v676" /><circle cx="525" cy="340" r="92" /><path d="M2 138h165v404H2M2 248h55v184H2M1048 138H883v404h165M1048 248h-55v184h55" /></>
        )}
      </g>
    </svg>
  );
}

/** Pick a place on the pitch, then the form follows with it filled in. */
export function JoinForm() {
  const [spot, setSpot] = useState<number | "coach">(10);
  const [sent, setSent] = useState<Values | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const role = spot === "coach" ? "Coach" : positions.find((p) => p.number === spot)!.name;

  const form = useForm<Values>({ resolver: zodResolver(schema), defaultValues: EMPTY, mode: "onTouched" });
  const minor = form.watch("minor");

  function pick(next: number | "coach") {
    setSpot(next);
    // On a phone the form sits below the pitch, so take the visitor to it.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setTimeout(() => panel.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" }), 420);
    }
  }

  const text = (name: TextName, label: string, props: React.ComponentProps<typeof Input> = {}) => (
    <FormField control={form.control} name={name} render={({ field }) => (
      <FormItem>
        <FormLabel>{label}</FormLabel>
        <FormControl><Input {...props} {...field} /></FormControl>
        <FormMessage />
      </FormItem>
    )} />
  );

  return (
    <div className="grid gap-x-10 gap-y-6 lg:min-h-[calc(min(100svh,56rem)-var(--top)-3rem)] lg:grid-cols-[1fr_minmax(27rem,0.72fr)] lg:grid-rows-[auto_1fr] lg:gap-y-3">
      <h1 className="text-d1 max-lg:-mb-3 lg:col-start-2 lg:text-[clamp(3rem,min(6.4vw,14svh),7.5rem)]">Pick your spot.</h1>
      <div className="grid min-w-0 grid-rows-[auto_1fr_auto] gap-3 lg:col-start-1 lg:row-span-2 lg:row-start-1">
        <p className="text-lead">Tap where you play. Tryouts are in {site.tryouts}.</p>
        <div className="grid min-h-[max(19rem,calc(100svh-var(--top)-12.75rem))] place-items-center [container-type:size] md:min-h-0 max-lg:md:aspect-[1050/680]">
        <div role="group" aria-label="Positions on the pitch" className="relative aspect-[680/960] w-[min(100cqw,70.8cqh)] md:aspect-[1050/680] md:w-[min(100cqw,154.4cqh)]">
          <Marks upright />
          <Marks upright={false} />
          {positions.map((p) => {
            const on = spot === p.number;
            return (
              <button
                key={p.number}
                type="button"
                aria-pressed={on}
                aria-label={`${p.name}, number ${p.number}`}
                onClick={() => pick(p.number)}
                className="absolute top-(--ty) left-(--tx) grid size-12 -translate-1/2 place-items-center rounded-full md:top-(--y) md:left-(--x) md:size-13 xl:size-14"
                style={{ "--x": `${p.x}%`, "--y": `${p.y}%`, "--tx": `${p.y}%`, "--ty": `${99 - p.x}%` } as React.CSSProperties}
              >
                <span className="absolute inset-0 rounded-full border-2 border-current bg-canal transition-colors duration-200 hover:bg-canal-deep" />
                {on && <motion.span layoutId="spot" className="absolute -inset-2 rounded-full bg-gold md:-inset-3" transition={{ type: "spring", stiffness: 210, damping: 24 }} />}
                <span className={cn("relative font-display text-[26px] leading-none font-extrabold transition-[scale,color] duration-300 ease-flow md:text-[30px]", on && "scale-150 text-ink")}>{p.number}</span>
              </button>
            );
          })}
        </div>
        </div>
        <button
          type="button"
          aria-pressed={spot === "coach"}
          onClick={() => pick("coach")}
          className="min-h-12 w-full border-2 border-dashed border-current px-4 font-[650] transition-colors duration-300 ease-flow hover:bg-canal-deep aria-pressed:border-solid aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:text-ink"
        >
          I coach. Put me on the touchline.
        </button>
      </div>

      <div ref={panel} className="grid scroll-mt-4 content-center bg-paper p-4 py-5 text-ink [--ring:var(--canal)] md:p-[clamp(1rem,3.4svh,2rem)]">
        <AnimatePresence mode="wait" initial={false}>
          {sent ? (
            <motion.div key="sent" role="status" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }} className="grid gap-5">
              <h2 className="text-d3">See you in January, {sent.name.split(" ")[0]}.</h2>
              <p>This is a concept, so nothing was sent or saved. On the live site, the club gets this and replies with the day and the field.</p>
              <dl className="border-t">
                {[["Trying out as", role], ["Email", sent.email], ["Phone", sent.phone], ...(sent.minor ? [["Parent or guardian", sent.guardianName]] : [])].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 border-b py-3"><dt className="text-muted-foreground">{k}</dt><dd className="text-right font-[650] [overflow-wrap:anywhere]">{v}</dd></div>
                ))}
              </dl>
              <Button variant="outline" onClick={() => { form.reset(EMPTY); setSent(null); }}>Register someone else</Button>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25, ease }}>
              <Form {...form}>
                <form noValidate onSubmit={form.handleSubmit((v) => { setSent(v); panel.current?.scrollIntoView({ block: "nearest" }); })} className="grid gap-[clamp(0.625rem,1.9svh,1rem)]">
                  <h2 aria-live="polite" className="overflow-hidden text-d3">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span key={role} initial={{ y: "70%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-70%", opacity: 0 }} transition={{ duration: 0.3, ease }} className="block pb-1">{role}</motion.span>
                    </AnimatePresence>
                  </h2>
                  <div className="grid grid-cols-10 gap-x-4 gap-y-[inherit] *:col-span-10 md:*:col-span-5">
                    {text("name", "Name", { autoComplete: "name" })}
                    {text("email", "Email", { type: "email", autoComplete: "email" })}
                    {text("phone", "Phone", { type: "tel", autoComplete: "tel" })}
                    <div className="grid grid-cols-[2fr_3fr] gap-x-4 max-md:contents max-md:*:col-span-5">
                      {text("year", "Birth year", { inputMode: "numeric", maxLength: 4, autoComplete: "bday-year" })}
                      {text("club", "Last club")}
                    </div>
                  </div>
                  <FormField control={form.control} name="minor" render={({ field }) => (
                    <FormItem className="flex min-h-11 items-center gap-3">
                      <FormControl><Checkbox checked={field.value} onCheckedChange={(v) => field.onChange(v === true)} /></FormControl>
                      <FormLabel className="cursor-pointer text-[17px] font-normal">I am under 18</FormLabel>
                    </FormItem>
                  )} />
                  <AnimatePresence initial={false}>
                    {minor && (
                      <motion.div key="guardian" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }} className="-mx-1 overflow-hidden px-1">
                        <div className="grid gap-4 pb-1 md:grid-cols-2">
                          {text("guardianName", "Parent or guardian name")}
                          {text("guardianPhone", "Parent or guardian phone", { type: "tel" })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <Button type="submit">Send my registration</Button>
                </form>
              </Form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
