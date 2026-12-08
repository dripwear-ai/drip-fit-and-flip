import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Box, Pause, Play, Shirt, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { TopBar } from "@/components/drip/TopBar";
import { categories, formatPrice, lookTotal, looks } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { styleEdits } from "@/lib/style-edits";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Drip — Swipe your style into existence" },
      {
        name: "description",
        content: "Swipe through shirts, jeans and full outfits, try them on your 3D twin and let AI style your wardrobe.",
      },
      { property: "og:title", content: "Drip — Swipe your style into existence" },
      {
        property: "og:description",
        content: "The Tinder for fashion: swipe, save, try on in 3D and style your closet with AI.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const fan = [
  { rotate: -9, x: -58, y: 18, z: 1 },
  { rotate: 8, x: 58, y: 22, z: 2 },
  { rotate: 0, x: 0, y: 0, z: 3 },
];

function StyleFan() {
  const [order, setOrder] = useState([0, 1, 2]);
  const [playing, setPlaying] = useState(false);
  const fanLooks = looks.slice(0, 3);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => setOrder((o) => [o[2]!, o[0]!, o[1]!]), 3800);
    return () => window.clearInterval(t);
  }, [playing]);

  return (
    <div className="relative mx-auto h-[355px] w-full">
      {fanLooks.map((look, i) => {
        const slot = fan[order.indexOf(i)] ?? fan[2]!;
        const front = slot.z === 3;
        return (
          <button
            key={look.id}
            type="button"
            onClick={() => { setPlaying(false); setOrder((o) => [o[2]!, o[0]!, o[1]!]); }}
            className="absolute left-1/2 top-0 h-[325px] w-[235px] overflow-hidden rounded-[1.75rem] border border-foreground/15 shadow-card transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none"
            style={{
              transform: `translateX(calc(-50% + ${slot.x}px)) translateY(${slot.y}px) rotate(${slot.rotate}deg) scale(${front ? 1 : 0.9})`,
              zIndex: slot.z,
            }}
            aria-label={`View ${look.title}`}
          >
            <img src={look.image} alt={look.title} width={470} height={650} fetchPriority={i === 2 ? "high" : "low"} className="size-full object-cover" draggable={false} />
            <div className="scrim absolute inset-0" />
            {front && <span className="absolute left-4 top-4 rounded-full bg-primary px-2.5 py-1 font-label text-[8px] font-extrabold text-primary-foreground">The outfit edit</span>}
            <div className={cn("absolute inset-x-0 bottom-0 p-4 text-left transition-opacity", front ? "opacity-100" : "opacity-0")}>
              <div className="font-label text-[10px] font-bold text-primary">{look.mood}</div>
              <div className="font-display text-3xl italic leading-tight">{look.title}</div>
              <div className="mt-1 flex items-center justify-between text-xs text-foreground/75">
                <span>{look.creator}</span>
                <span className="font-bold text-foreground">{formatPrice(lookTotal(look))}</span>
              </div>
            </div>
          </button>
        );
      })}
      <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause outfit previews" : "Play outfit previews"} className="absolute bottom-0 right-0 z-10 grid size-8 place-items-center rounded-full border border-border bg-card text-muted-foreground">
        {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
      </button>
    </div>
  );
}

function Marquee() {
  const [playing, setPlaying] = useState(false);
  useEffect(() => { setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  const words = ["Swipe", "Save", "Try on in 3D", "Style your closet", "Cop the fit"];
  const row = [...words, ...words];
  return (
    <div className="bg-signal relative -mx-1 -rotate-2 overflow-hidden py-2.5 text-primary-foreground">
      <div className="flex w-max animate-marquee gap-6 whitespace-nowrap font-label text-sm font-extrabold" style={{ animationPlayState: playing ? "running" : "paused" }}>
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center gap-6">
            {w} <span aria-hidden>✦</span>
          </span>
        ))}
      </div>
      <button type="button" aria-label={playing ? "Pause style ticker" : "Play style ticker"} onClick={() => setPlaying((p) => !p)} className="absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground">
        {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
      </button>
    </div>
  );
}

function Home() {
  return (
    <main className="pb-36">
      <TopBar />

      <section className="px-6 pt-4 animate-rise">
        <div className="flex items-center gap-2 font-label text-[9px] font-bold text-primary"><span className="h-px w-7 bg-primary" /> One you. Many moods.</div>
        <h1 className="mt-4 font-display text-[4rem] leading-[0.86] tracking-tight">
          Different day.<br /><em className="text-primary">Different drip.</em>
        </h1>
        <p className="mt-4 max-w-[33ch] text-sm text-muted-foreground">
          Street to celebration. Work to weekend.<br />Find your mood. Swipe your style.
        </p>
        <Link to="/discover" className="bg-signal mt-5 flex h-12 items-center justify-between rounded-full px-5 font-label text-[11px] font-extrabold text-primary-foreground shadow-glow">Find my next fit <ArrowUpRight className="size-5" /></Link>
        <div className="mt-3 flex items-center justify-center gap-4 text-[10px] text-muted-foreground"><span>← Skip</span><span className="text-foreground">↑ Switch brands</span><span className="text-primary">Save →</span></div>
      </section>

      <section className="mt-8 px-5" aria-label="Shop by style">
        <div className="mb-4 flex items-end justify-between gap-3"><h2 className="font-display text-3xl">What’s your <em>mood?</em></h2><span className="font-label text-[8px] font-bold text-muted-foreground">6 style worlds</span></div>
        <div className="grid grid-cols-2 gap-3">
          {styleEdits.map((edit, i) => (
            <Link key={edit.slug} to="/styles/$style" params={{ style: edit.slug }} aria-label={`Explore ${edit.name}`} data-style={edit.slug} className={cn("style-tile group relative isolate overflow-hidden rounded-3xl border border-border", i === 0 ? "col-span-2 h-56" : "h-48")}>
              <img src={edit.image} alt={edit.name} width={600} height={800} loading={i < 2 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
              <div className="scrim absolute inset-0" />
              <span className="absolute left-4 top-4 font-label text-[8px] font-bold text-foreground/80">0{i + 1} / The edit</span>
              <div className="absolute inset-x-0 bottom-0 p-4"><div className="mb-1 font-label text-[8px] font-bold text-primary">{edit.eyebrow}</div><div className="flex items-end justify-between gap-2"><h3 className={cn("style-title font-display leading-none", i === 0 ? "text-5xl" : "text-3xl")}>{edit.name}</h3><span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><ArrowUpRight className="size-4" /></span></div></div>
            </Link>
          ))}
          <Link to="/discover" className="flex h-48 flex-col justify-between rounded-3xl border border-primary/20 bg-primary/5 p-4"><Sparkles className="size-5 text-primary" /><div><h3 className="font-display text-3xl">Mix it <em>up.</em></h3><p className="mt-2 text-xs text-muted-foreground">No labels. Explore everything.</p><ArrowUpRight className="mt-3 size-5 text-primary" /></div></Link>
        </div>
      </section>

      <section className="mt-10 px-5" aria-label="Outfit previews">
        <h2 className="mb-6 font-display text-3xl">A little <em>inspiration.</em></h2>
        <StyleFan />
      </section>

      <section className="mt-6">
        <Marquee />
      </section>

      <section className="mt-12 px-5">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-4xl leading-none">
            Trending <em>fits</em>
          </h2>
          <Link to="/ootd" className="font-label text-[10px] font-bold text-primary">
            See all
          </Link>
        </div>
        <div className="no-scrollbar -mx-5 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5">
          {looks.map((look) => (
            <Link
              key={look.id}
              to="/ootd"
              className="group relative h-72 w-48 shrink-0 snap-start overflow-hidden rounded-3xl"
            >
              <img
                src={look.image}
                alt={look.title}
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="scrim absolute inset-0" />
              <span className="glass absolute left-3 top-3 rounded-full px-2.5 py-1 font-label text-[9px] font-bold">
                {look.mood}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-3">
                <div className="font-display text-2xl italic leading-tight">{look.title}</div>
                <div className="text-xs font-bold text-primary">{formatPrice(lookTotal(look))}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12 grid grid-cols-2 gap-3 px-5">
        <Link
          to="/ootd/try-on"
          className="grain relative col-span-2 overflow-hidden rounded-3xl bg-clay-gradient p-5 text-clay-foreground"
        >
          <Box className="size-6" />
          <div className="mt-8 font-display text-4xl leading-none">
            Your <em>3D twin</em>
          </div>
          <p className="mt-2 max-w-[24ch] text-sm opacity-85">Enter your measurements. See every piece on your exact body.</p>
          <ArrowUpRight className="absolute right-5 top-5 size-6" />
        </Link>
        <Link to="/ootd/wardrobe" className="relative overflow-hidden rounded-3xl bg-card p-4">
          <Shirt className="size-5 text-primary" />
          <div className="mt-6 font-display text-2xl leading-none">
            AI <em>Wardrobe</em>
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground">Outfits from clothes you own.</p>
        </Link>
        <Link to="/discover" className="relative overflow-hidden rounded-3xl bg-card p-4">
          <Sparkles className="size-5 text-primary" />
          <div className="mt-6 font-display text-2xl leading-none">
            Start <em>swiping</em>
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground">Find a piece. Make it yours.</p>
        </Link>
      </section>

      <section className="mt-12 px-5">
        <h2 className="font-display text-4xl leading-none">
          Shop by <em>drop</em>
        </h2>
        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {categories.map((c, i) => (
            <Link
              key={c.slug}
              to="/discover/$category"
              params={{ category: c.slug }}
              className={cn(
                "group relative overflow-hidden rounded-2xl",
                i === 0 ? "col-span-2 row-span-2 aspect-auto" : "aspect-[3/4]",
              )}
            >
              <img src={c.cover} alt={c.name} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="scrim absolute inset-0" />
              <div className="absolute bottom-2 left-2.5 font-label text-[10px] font-bold">{c.name}</div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
