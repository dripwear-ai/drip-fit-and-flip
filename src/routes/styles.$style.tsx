import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TopBar } from "@/components/drip/TopBar";
import { SwipeDeck, type SwipeDeckHandle, type SwipeDir } from "@/components/drip/SwipeDeck";
import { ProductCard } from "@/components/drip/ProductCard";
import { ActionButtons } from "@/components/drip/ActionButtons";
import { DeckProgress } from "@/components/drip/DeckProgress";
import { useProducts, useSwipes, type CatalogProduct } from "@/hooks/use-drip-data";
import { useSaved } from "@/hooks/use-saved";
import { getStyleEdit, piecesForStyle } from "@/lib/style-edits";
import { nextBrandIndex } from "@/lib/swipe-physics";

export const Route = createFileRoute("/styles/$style")({
  loader: ({ params }) => {
    const edit = getStyleEdit(params.style);
    if (!edit) throw notFound();
    return { edit };
  },
  head: ({ loaderData }) => ({ meta: [
    { title: `${loaderData?.edit.name ?? "Style edits"} — Drip` },
    { name: "description", content: loaderData?.edit.description ?? "Find your style on Drip." },
    { property: "og:title", content: `${loaderData?.edit.name ?? "Style edits"} — Drip` },
    { property: "og:description", content: loaderData?.edit.description ?? "Find your style on Drip." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  notFoundComponent: () => <div className="grid min-h-dvh place-content-center gap-4 p-6 text-center"><h1 className="font-display text-4xl">That edit isn’t here.</h1><Link to="/" className="text-primary">Explore all styles</Link></div>,
  errorComponent: () => <div className="grid min-h-dvh place-content-center gap-4 p-6 text-center"><h1 className="font-display text-4xl">Couldn’t open this edit.</h1><Link to="/" className="text-primary">Back to Drip</Link></div>,
  component: StyleWorld,
});

function StyleWorld() {
  const { edit } = Route.useLoaderData();
  const products = useProducts();
  const items = piecesForStyle(products.data ?? [], edit);
  const saved = useSaved();
  const swipes = useSwipes();
  const deck = useRef<SwipeDeckHandle>(null);
  const swipeIds = useRef<Promise<string | null>[]>([]);
  const saves = useRef<(Promise<boolean> | null)[]>([]);
  const [index, setIndex] = useState(0);
  const [canUndo, setCanUndo] = useState(false);
  const [variants, setVariants] = useState<Record<string, number>>({});
  const variantOf = (p: CatalogProduct) => p.variants[(variants[p.id] ?? 0) % p.variants.length];
  const onSwipe = (dir: SwipeDir, p: CatalogProduct): "stay" | void => {
    if (dir === "up") {
      setVariants((v) => ({ ...v, [p.id]: nextBrandIndex(v[p.id] ?? 0, p.variants.length) }));
      return "stay";
    }
    const variant = variantOf(p);
    if (!variant) return;
    saves.current.push(dir === "right" ? saved.savePiece(p, variant) : null);
    swipeIds.current.push(swipes.record(dir, { productId: p.id, variantId: variant.id }));
  };
  return (
    <main data-style={edit.slug} className="style-world flex h-dvh flex-col pb-24">
      <TopBar back title={edit.name} />
      <section className="shrink-0 px-5 pb-3">
        <div className="font-label text-[8px] font-bold text-primary">{edit.eyebrow}</div>
        <h1 className="style-title mt-1 font-display text-4xl leading-none">{edit.title}</h1>
        <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">{edit.description}</p>
        {edit.note && <p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">{edit.note}</p>}
      </section>
      <DeckProgress index={index} total={items.length} label="Your curated edit" />
      <div className="relative min-h-0 flex-1 px-3">
        <SwipeDeck key={edit.slug} ref={deck} items={items} getKey={(p) => p.id} getImage={(p) => p.image} loading={products.isLoading} allowUp={(items[index]?.variants.length ?? 0) > 1} className="size-full" labels={{ left: "Pass", right: "Save", up: "Next brand" }} onIndexChange={setIndex} onHistoryChange={setCanUndo} onSwipe={onSwipe}
          onUndo={(dir, p) => {
            void swipes.remove(swipeIds.current.pop() ?? null);
            const pending = saves.current.pop();
            const variant = variantOf(p);
            if (dir === "right" && pending && variant) void pending.then((created) => { if (created) saved.unsavePiece(p, variant); });
          }}
          renderCard={(p) => <ProductCard p={p} variantIndex={variants[p.id] ?? 0} />}
          empty={<div className="flex size-full flex-col items-center justify-center gap-4 rounded-[2rem] border border-border bg-card/60 px-6 text-center"><h2 className="font-display text-4xl">{products.isError ? "This edit couldn’t load." : "You’ve seen this edit."}</h2><p className="text-xs text-muted-foreground">{products.isError ? "Try loading your pieces again." : "Explore another side of your style, or revisit these pieces."}</p><Button onClick={() => products.isError ? void products.refetch() : deck.current?.reset()} className="rounded-full"><RotateCcw className="size-4" />{products.isError ? "Try again" : "Revisit this edit"}</Button><Link to="/" className="font-label text-[10px] font-bold text-primary">Explore all styles</Link></div>}
        />
      </div>
      <ActionButtons className="mt-3" {...((items[index]?.variants.length ?? 0) > 1 ? { upLabel: "Brand" } : {})} canUndo={canUndo} onUndo={() => deck.current?.undo()} onAction={(dir) => deck.current?.swipe(dir)} />
    </main>
  );
}