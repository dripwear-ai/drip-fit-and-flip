import { Button } from "@/components/ui/button";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ActionButtons } from "@/components/drip/ActionButtons";
import { DeckProgress } from "@/components/drip/DeckProgress";
import { SwipeDeck, type SwipeDeckHandle, type SwipeDir } from "@/components/drip/SwipeDeck";
import { TopBar } from "@/components/drip/TopBar";
import { useProducts, useSwipes, type CatalogProduct } from "@/hooks/use-drip-data";
import { useSaved } from "@/hooks/use-saved";
import { categories, getCategory } from "@/lib/catalog";
import { nextBrandIndex } from "@/lib/swipe-physics";
import { ProductCard } from "@/components/drip/ProductCard";

export const Route = createFileRoute("/discover/$category")({
  loader: ({ params }) => {
    const category = getCategory(params.category);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    const name = loaderData?.category.name ?? "Unavailable";
    return {
      meta: [
        { title: `${name} — Swipe on Drip` },
        { name: "description", content: `Swipe right to save ${name.toLowerCase()} to your wishlist, swipe up to see other brands.` },
        { property: "og:title", content: `${name} — Swipe on Drip` },
        { property: "og:description", content: `Full-screen swipe cards for ${name.toLowerCase()} from top brands.` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  notFoundComponent: () => (
    <main className="grid h-dvh place-items-center px-6 text-center">
      <div>
        <div className="font-display text-5xl italic">No such drop.</div>
        <Link to="/discover" className="mt-5 inline-block rounded-full bg-primary px-5 py-2.5 font-label text-[10px] font-bold text-primary-foreground">
          Back to Discover
        </Link>
      </div>
    </main>
  ),
  component: CategoryDeck,
});


function CategoryDeck() {
  const { category } = Route.useLoaderData();
  const products = useProducts(category.slug);
  const items = products.data ?? [];
  const saved = useSaved();
  const swipes = useSwipes();
  const swipeIds = useRef<Promise<string | null>[]>([]);
  const saves = useRef<(Promise<boolean> | null)[]>([]);
  const deck = useRef<SwipeDeckHandle>(null);
  const [variants, setVariants] = useState<Record<string, number>>({});
  const [index, setIndex] = useState(0);
  const [canUndo, setCanUndo] = useState(false);
  const others = categories.filter((c) => c.slug !== category.slug);

  const variantOf = (p: CatalogProduct) => p.variants[(variants[p.id] ?? 0) % p.variants.length];

  const onSwipe = (dir: SwipeDir, p: CatalogProduct): "stay" | void => {
    if (dir === "up") {
      // The card itself shows the new brand; keep this path free of extra work so the flip stays instant.
      setVariants((s) => ({ ...s, [p.id]: nextBrandIndex(s[p.id] ?? 0, p.variants.length) }));
      return "stay";
    }
    const v = variantOf(p);
    if (!v) return;
    saves.current.push(dir === "right" ? saved.savePiece(p, v) : null);
    swipeIds.current.push(swipes.record(dir, { productId: p.id, variantId: v.id }));
    if (dir === "right") {
      const pending = saves.current[saves.current.length - 1];
      void pending?.then((created) => {
        if (created) toast.success("Saved to wishlist", {
          description: saved.signedIn ? `${v.brand} · ${p.name}` : `${v.brand} · ${p.name} — sign in to keep it on every device`,
        });
      });
    }
  };

  const onUndo = (dir: SwipeDir, p: CatalogProduct) => {
    void swipes.remove(swipeIds.current.pop() ?? null);
    const pending = saves.current.pop();
    const v = variantOf(p);
    if (dir === "right" && pending && v) {
      void pending.then((created) => { if (created) saved.unsavePiece(p, v); });
      toast("Removed from wishlist", { description: p.name });
    }
  };

  return (
    <main className="flex h-dvh flex-col pb-24">
      <TopBar back title={category.name} />
      <DeckProgress index={index} total={items.length} label="Find your next favourite" />

      <div className="relative min-h-0 flex-1 px-3">
        <SwipeDeck
          key={category.slug}
          ref={deck}
          items={items}
          allowUp={(items[index]?.variants.length ?? 0) > 1}
          getKey={(p) => p.id}
          labels={{ left: "Nope", right: "Save", up: "Next brand" }}
          className="size-full"
          loading={products.isLoading}
          getImage={(p) => p.image}
          onIndexChange={setIndex}
          onHistoryChange={setCanUndo}
          onUndo={onUndo}
          renderCard={(p) => <ProductCard p={p} variantIndex={variants[p.id] ?? 0} />}
          onSwipe={onSwipe}
          empty={
            products.isError ? (
              <div className="flex size-full flex-col items-center justify-center rounded-[2rem] border border-dashed border-border px-6 text-center">
                <div className="font-display text-4xl italic">Couldn’t load this drop.</div>
                <Button variant="ghost"
                  type="button"
                  onClick={() => void products.refetch()}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-label text-[10px] font-bold text-primary-foreground"
                >
                  <RotateCcw className="size-3.5" /> Try again
                </Button>
              </div>
            ) : (
            <div className="flex size-full flex-col items-center justify-center rounded-[2rem] border border-dashed border-border px-6 text-center">
              <div className="font-display text-5xl italic">All caught up.</div>
              <p className="mt-2 text-sm text-muted-foreground">Fresh {category.name.toLowerCase()} land every morning. Try another drop:</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {others.map((c) => (
                  <Link
                    key={c.slug}
                    to="/discover/$category"
                    params={{ category: c.slug }}
                    className="rounded-full border border-border px-4 py-2 font-label text-[10px] font-bold hover:border-primary hover:text-primary"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
              <Button variant="ghost"
                type="button"
                onClick={() => deck.current?.reset()}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-label text-[10px] font-bold text-primary-foreground"
              >
                <RotateCcw className="size-3.5" /> Swipe again
              </Button>
            </div>
            )
          }
        />
      </div>

      <ActionButtons className="mt-4" {...((items[index]?.variants.length ?? 0) > 1 ? { upLabel: "Brand" } : {})} canUndo={canUndo} onUndo={() => deck.current?.undo()} onAction={(d) => deck.current?.swipe(d)} />
    </main>
  );
}
