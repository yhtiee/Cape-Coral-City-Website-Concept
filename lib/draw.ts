import { groundOf, formatDate, formatScore, type Match } from "./data/matches";
import { site } from "./data/site";
import { waters } from "./data/squad";

/**
 * Pictures people can post, drawn in the browser. What you see is the file you get,
 * and nothing typed in here leaves the visitor's device.
 */
export type Picture = { width: number; height: number; name: string; alt: string; draw: (ctx: CanvasRenderingContext2D) => Promise<void> };

const C = { canal: "#31556c", ivory: "#f3ede9", gold: "#dfac69", ink: "#0d0c0b", water: "#e6edf1", white: "#ffffff", muted: "#4b555b" };
type Trace = "white" | "blue" | "gold" | "ink" | "ivory";

const cache = new Map<string, Promise<HTMLImageElement>>();
function image(src: string) {
  if (!cache.has(src)) {
    cache.set(src, new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => { cache.delete(src); reject(new Error(`Could not load ${src}`)); };
      img.src = src;
    }));
  }
  return cache.get(src)!;
}

const families = () => {
  const css = getComputedStyle(document.documentElement);
  const pick = (a: string, fallback: string) => [css.getPropertyValue(`${a}`), css.getPropertyValue(`${a}-ext`), fallback].map((s) => s.trim()).filter(Boolean).join(", ");
  return { display: pick("--font-condensed", "sans-serif"), text: pick("--font-text", "sans-serif") };
};

async function fonts() {
  const f = families();
  const wanted = [["800 80px", f.display], ["900 80px", f.display], ["400 40px", f.text], ["650 40px", f.text]];
  // One at a time, and none may stop the picture: the fallback names a system font that many phones do not have.
  await Promise.allSettled(wanted.flatMap(([size, list]) => list.split(",").map((name) => document.fonts.load(`${size} ${name.trim()}`))));
  return f;
}

function fit(ctx: CanvasRenderingContext2D, text: string, font: (size: number) => string, size: number, max: number) {
  ctx.font = font(size);
  const w = ctx.measureText(text).width;
  const s = w > max ? Math.floor((size * max) / w) : size;
  ctx.font = font(s);
  return s;
}

async function cut(ctx: CanvasRenderingContext2D, text: string, o: { x: number; y: number; size: number; color: string; trace: Trace; water: number; zoom: number; align?: CanvasTextAlign }) {
  const { display } = families();
  const layer = document.createElement("canvas");
  layer.width = ctx.canvas.width;
  layer.height = ctx.canvas.height;
  const l = layer.getContext("2d")!;
  l.font = `900 ${o.size}px ${display}`;
  if ("letterSpacing" in l) l.letterSpacing = `${-0.03 * o.size}px`;
  l.textAlign = o.align ?? "left";
  l.fillStyle = o.color;
  l.fillText(text, o.x, o.y);
  l.globalCompositeOperation = "source-atop";
  const map = await image(`/map/canals-${o.trace}.svg`);
  const w = o.zoom;
  const h = (w * 949) / 1265;
  const tw = l.measureText(text).width;
  const left = o.align === "center" ? o.x - tw / 2 : o.x;
  const [px, py] = waters[o.water % waters.length];
  l.drawImage(map, left - ((w - tw) * px) / 100, o.y - o.size * 0.75 - ((h - o.size * 0.8) * py) / 100, w, h);
  ctx.drawImage(layer, 0, 0);
}

const badge = async (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) =>
  ctx.drawImage(await image("/images/club-badge-960.webp"), x, y, size, size);

function details(ctx: CanvasRenderingContext2D, f: { display: string; text: string }, match: Match, sponsor: string) {
  ctx.textAlign = "left";
  fit(ctx, match.opponent, (s) => `800 ${s}px ${f.display}`, 96, 640);
  ctx.fillText(match.opponent, 76, 1712);
  ctx.font = `400 46px ${f.text}`;
  ctx.fillText(formatDate(match.date), 76, 1778);
  ctx.fillText(groundOf(match).name, 76, 1838);
  ctx.textAlign = "right";
  ctx.font = `400 38px ${f.text}`;
  ctx.fillText("With", 1004, 1786);
  fit(ctx, sponsor, (s) => `650 ${s}px ${f.text}`, 44, 400);
  ctx.fillText(sponsor, 1004, 1838);
}

export function poster(match: Match, sponsor: string = site.sponsor): Picture {
  const ground = groundOf(match);
  const away = !match.home && ground.bearing !== null;
  return {
    width: 1080,
    height: 1920,
    name: `cape-coral-city-${match.opponent.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`,
    alt: away
      ? `Match poster: ${ground.miles} miles for this one. ${match.opponent}, ${formatDate(match.date)}, ${ground.name}. With ${sponsor}`
      : `Match poster: Come to the Cape. ${match.opponent}, ${formatDate(match.date)}, ${ground.name}. With ${sponsor}`,
    async draw(ctx) {
      const f = await fonts();
      if (away) {
        ctx.fillStyle = C.canal;
        ctx.fillRect(0, 0, 1080, 1920);
        // Short trips get a closer chart, so the route is always long enough to see.
        const near = ground.miles < 40;
        const mile = near ? 34 : 9.7;
        const a = (ground.bearing! * Math.PI) / 180;
        // Slide the start sideways so the route runs up the left and clears the headline.
        const cx = Math.min(577, Math.max(210, 130 - Math.sin(a) * ground.miles * mile)), cy = 1420;
        ctx.strokeStyle = "rgba(243,237,233,.3)";
        ctx.lineWidth = 3;
        for (const r of near ? [10, 20, 30, 40] : [25, 50, 75, 100, 125]) { ctx.beginPath(); ctx.arc(cx, cy, r * mile, 0, Math.PI * 2); ctx.stroke(); }
        const x = cx + Math.sin(a) * ground.miles * mile;
        const y = cy - Math.cos(a) * ground.miles * mile;
        ctx.strokeStyle = C.gold;
        ctx.lineWidth = 14;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke();
        ctx.fillStyle = C.gold;
        ctx.beginPath(); ctx.arc(x, y, 32, 0, Math.PI * 2); ctx.fill();
        await badge(ctx, cx - 160, cy - 160, 320);
        ctx.fillStyle = C.ivory;
        ctx.font = `800 236px ${f.display}`;
        ctx.textAlign = "right";
        [String(ground.miles), "miles", "for this", "one."].forEach((line, i) => ctx.fillText(line, 1004, 250 + i * 200));
        details(ctx, f, match, sponsor);
      } else {
        ctx.fillStyle = C.gold;
        ctx.fillRect(0, 0, 1080, 1920);
        ctx.fillStyle = C.ink;
        ctx.font = `800 270px ${f.display}`;
        ctx.textAlign = "left";
        ctx.fillText("Come to", 70, 270);
        ctx.fillText("the Cape.", 70, 492);
        ctx.fillRect(0, 596, 1080, 710);
        ctx.save();
        ctx.beginPath(); ctx.rect(0, 596, 1080, 710); ctx.clip();
        ctx.drawImage(await image("/map/canals-gold.svg"), -216, 390, 1620, 1215);
        ctx.restore();
        await badge(ctx, 70, 1336, 258);
        ctx.fillStyle = C.ink;
        details(ctx, f, match, sponsor);
      }
    },
  };
}

export function result(match: Match): Picture {
  return {
    width: 1080,
    height: 1080,
    name: `cape-coral-city-result-${match.id}.png`,
    alt: `Result: Cape Coral City FC ${match.score![0]}, ${match.opponent} ${match.score![1]}. ${formatDate(match.date)}, ${groundOf(match).name}`,
    async draw(ctx) {
      const f = await fonts();
      ctx.fillStyle = C.white;
      ctx.fillRect(0, 0, 1080, 1080);
      ctx.fillStyle = C.ink;
      ctx.font = `800 92px ${f.display}`;
      ctx.fillText(site.name, 64, 142);
      fit(ctx, match.opponent, (s) => `800 ${s}px ${f.display}`, 92, 720);
      ctx.fillText(match.opponent, 64, 230);
      ctx.fillStyle = C.muted;
      ctx.font = `400 38px ${f.text}`;
      ctx.fillText(`${formatDate(match.date)} at ${groundOf(match).name}`, 64, 296);
      await badge(ctx, 840, 64, 176);
      await cut(ctx, formatScore(match.score!), { x: 60, y: 990, size: 760, color: C.canal, trace: "white", water: 2, zoom: 2480 });
    },
  };
}

export type CardTone = "canal" | "water" | "gold";
export const cardTones: CardTone[] = ["canal", "water", "gold"];

export function numberCard(o: { name: string; number: string; water: number; tone: CardTone }): Picture {
  const name = o.name.trim() || "Your name";
  const number = o.number || "0";
  const look = {
    canal: { ground: C.canal, ink: C.ivory, fill: C.ivory, trace: "blue" as Trace },
    water: { ground: C.water, ink: C.ink, fill: C.canal, trace: "white" as Trace },
    gold: { ground: C.gold, ink: C.ink, fill: C.ink, trace: "gold" as Trace },
  }[o.tone];
  return {
    width: 1080,
    height: 1350,
    name: `my-cape-number-${number}.png`,
    alt: `Your card: ${name}, number ${number}, cut from the canals of Cape Coral`,
    async draw(ctx) {
      const f = await fonts();
      ctx.fillStyle = look.ground;
      ctx.fillRect(0, 0, 1080, 1350);
      ctx.fillStyle = look.ink;
      fit(ctx, name, (s) => `800 ${s}px ${f.display}`, 138, 690);
      ctx.fillText(name, 64, 172);
      await badge(ctx, 806, 60, 210);
      await cut(ctx, number, { x: 540, y: 1130, size: 1040, color: look.fill, trace: look.trace, water: o.water, zoom: 2380, align: "center" });
      ctx.fillStyle = look.ink;
      ctx.font = `400 42px ${f.text}`;
      ctx.fillText("Cut from the canals of Cape Coral", 64, 1282);
    },
  };
}
