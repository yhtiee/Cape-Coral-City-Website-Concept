"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useInView, useMotionValueEvent, useReducedMotion, useTransform, type AnimationPlaybackControls } from "motion/react";

import { Pitch } from "@/components/site/pitch";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ORBIT = 1_320_000; // feet: about 250 miles
const PITCH = 300;

function altitude(v: number) {
  const feet = Math.exp(Math.log(ORBIT) + (Math.log(PITCH) - Math.log(ORBIT)) * (v / 100));
  if (feet >= 26_400) return `${Math.round(feet / 5280)} miles up`;
  const step = 10 ** Math.max(0, Math.floor(Math.log10(feet)) - 1);
  return `${(Math.round(feet / step) * step).toLocaleString("en-US")} feet up`;
}

/**
 * The drop from orbit to the pitch. `t` runs 0 to 100: the photo zooms into the
 * canals, the canal map takes over in exactly the same place, then the pitch.
 * It drops when the picture scrolls into view and climbs back to orbit as it scrolls away,
 * so it is ready to play again. Touching the slider or the button takes over until the visitor
 * scrolls away, and visitors who ask for less motion start it themselves.
 */
export function Drop({ mark, ending }: { mark?: string; ending: string }) {
  const t = useMotionValue(0);
  const still = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const picture = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const target = useRef(0);
  const inside = useInView(picture, { amount: 0.6 });
  const near = useInView(picture, { amount: 0.3 });
  const run = useRef<AnimationPlaybackControls | null>(null);
  const [thumb, setThumb] = useState(0);
  const [height, setHeight] = useState(altitude(0));

  useMotionValueEvent(t, "change", (v) => setHeight(altitude(v)));

  const transform = useTransform(t, (v) => {
    const a = clamp(v / 50);
    const b = clamp((v - 50) / 50);
    return `scale(calc(1 + (var(--drop-end) - 1) * ${a} + ${1.6 * b})) translate(calc(-1 * (var(--drop-from) * ${1 - a} + 81.1% * ${a})), ${-(50 - 21.6 * a)}%)`;
  });
  const photo = useTransform(t, [42, 58], [1, 0]);
  const map = useTransform(t, [37, 49, 70, 90], [0, 1, 1, 0]);
  const pitch = useTransform(t, [80, 99], [0, 1]);
  const pitchScale = useTransform(t, [70, 100], [0.72, 1]);

  const down = thumb < 95;

  function travel(to: number, seconds: number) {
    run.current?.stop();
    target.current = to;
    const distance = Math.abs(to - t.get()) / 100;
    run.current = animate(t, to, { duration: Math.max(0.8, seconds * distance), ease: [0.6, 0.02, 0.2, 1], onUpdate: (v) => setThumb(Math.round(v)) });
  }

  useEffect(() => {
    if (!inside || still) return;
    // A short beat, so the photo registers as a photo before it moves.
    const id = setTimeout(() => { if (!touched.current && target.current !== 100) travel(100, 4.6); }, 400);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inside, still]);

  useEffect(() => {
    if (near || still) return;
    touched.current = false;
    if (t.get() > 0) travel(0, 1.4);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [near, still]);

  function slide([v]: number[]) {
    touched.current = true;
    target.current = v;
    run.current?.stop();
    setThumb(v);
    run.current = animate(t, v, still ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 24 });
  }

  function drop() {
    touched.current = true;
    run.current?.stop();
    // On a short screen the picture can sit below the fold. Bring all of it into view first.
    const box = section.current?.getBoundingClientRect();
    if (box && (box.bottom > window.innerHeight || box.top < 0)) section.current!.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
    const to = down ? 100 : 0;
    if (still) {
      t.jump(to);
      setHeight(altitude(to));
      setThumb(to);
      return;
    }
    travel(to, 4.6);
  }

  const what = thumb < 30 ? "The Cape in a NASA photo from the space station" : thumb < 75 ? "More than 400 miles of canals" : ending;

  return (
    <section ref={section} aria-label="Drop in from orbit" className="on-canal flex h-[min(100svh,67.5rem)] min-h-[30rem] flex-col bg-canal text-ivory">
      <div className="gutter flex flex-wrap items-center gap-x-5 md:gap-x-10 gap-y-1 py-4">
        <p className="grid gap-0.5 max-md:min-w-0 max-md:flex-1 md:min-w-[300px]">
          <span className="text-d3 tabular-nums">{height}</span>
          <span className="text-small">{what}</span>
        </p>
        <div className="grid min-w-[200px] flex-1 max-md:order-2 max-md:basis-full">
          <span className="text-small max-md:hidden" aria-hidden>Altitude</span>
          <Slider value={[thumb]} onPointerDown={() => { touched.current = true; run.current?.stop(); }} onValueChange={slide} min={0} max={100} step={1} thumbLabel="Altitude, from orbit to the pitch" thumbValueText={height} />
        </div>
        <Button variant="outline" onClick={drop} className="min-w-[138px] max-md:order-1">{down ? "Drop in" : "Back to orbit"}</Button>
      </div>

      <div ref={picture} className="[container-type:size] relative min-h-0 flex-1 overflow-hidden [--drop-end:1.9] [--drop-from:62%] md:[--drop-end:2.95] md:[--drop-from:50%]">
        <motion.div className="absolute top-1/2 left-1/2 aspect-[2686/1200] h-[max(100cqh,44.7cqw)] max-w-none origin-top-left will-change-transform" style={{ transform }}>
          <motion.img
            src="/images/cape-coral-orbit-1440.webp"
            srcSet="/images/cape-coral-orbit-1440.webp 1440w, /images/cape-coral-orbit-2686.webp 2686w"
            sizes="(min-width: 768px) 100vw, 1400px"
            alt="Cape Coral photographed from the International Space Station, its canals drawn as dark lines between the streets"
            width={2686}
            height={1200}
            fetchPriority="high"
            className="absolute inset-0 size-full max-w-none"
            style={{ opacity: photo }}
          />
          <motion.img src="/map/canals-ivory.svg" alt="" className="absolute top-[-3.33%] left-[62.18%] h-[63.5%] w-[37.82%] max-w-none" style={{ opacity: map }} />
        </motion.div>
        <motion.div className="pointer-events-none absolute inset-0 grid place-items-center p-6" style={{ opacity: pitch }} aria-hidden={thumb < 90}>
          <motion.div className="w-[min(60cqw,43cqh)] md:w-[min(1180px,82cqw,190cqh)]" style={{ scale: pitchScale }}>
            <Pitch mark={mark} upright className="md:hidden" />
            <Pitch mark={mark} className="hidden md:block" />
          </motion.div>
        </motion.div>
      </div>
      <p className="gutter py-2 text-small text-ivory/85">Photo: NASA, 2016</p>
    </section>
  );
}
