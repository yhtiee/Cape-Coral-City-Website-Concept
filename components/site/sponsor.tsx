"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { PictureCanvas } from "@/components/site/picture";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { findMatch } from "@/lib/data/matches";
import { poster } from "@/lib/draw";

const schema = z.object({
  business: z.string().trim().min(2, "Enter your business name."),
  email: z.email("Enter an email address, such as hello@example.com."),
});

/** A sponsor sees their own name on a match poster before they ask about it. */
export function Sponsor() {
  const [sent, setSent] = useState(false);
  const form = useForm({ resolver: zodResolver(schema), defaultValues: { business: "", email: "" }, mode: "onTouched" });
  const business = form.watch("business").trim() || "Your business";
  const picture = useMemo(() => poster(findMatch("premier"), business), [business]);

  return (
    <section id="sponsor" className="gutter grid content-center gap-5 section-y screen lg:grid-cols-2 lg:gap-18">
      <div className="contents lg:grid lg:content-center lg:gap-[clamp(1rem,3svh,1.5rem)]">
        <h2 className="text-d2">See your business on the next poster.</h2>
        <p className="max-w-[480px] text-lead">Every match poster carries our sponsor. Fans save them and share them, so your name goes where the match goes. Type it in and look.</p>
        <Form {...form}>
          <form noValidate onSubmit={form.handleSubmit(() => setSent(true))} className="order-2 grid grid-cols-2 gap-x-3 gap-y-4 lg:order-none lg:max-w-[520px]">
            <FormField control={form.control} name="business" render={({ field }) => (
              <FormItem><FormLabel>Business name</FormLabel><FormControl><Input autoComplete="organization" maxLength={28} {...field} onChange={(e) => { setSent(false); field.onChange(e); }} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="email" render={({ field }) => (
              <FormItem><FormLabel>Your email</FormLabel><FormControl><Input type="email" autoComplete="email" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <Button type="submit" variant="outline" className="col-span-2 justify-self-start">Ask about sponsoring</Button>
            <AnimatePresence>
              {sent && (
                <motion.p role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="col-span-2 bg-water px-4 py-3 text-small">
                  This is a concept, so nothing was sent. On the live site, the club gets your message.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Form>
      </div>
      <PictureCanvas picture={picture} className="order-1 aspect-[1080/800] h-auto max-h-[29svh] w-full object-cover object-bottom md:mx-auto md:aspect-auto md:h-[46svh] md:max-h-none md:w-auto lg:order-none lg:h-[min(80svh,46rem)] lg:max-h-none lg:w-auto" />
    </section>
  );
}
