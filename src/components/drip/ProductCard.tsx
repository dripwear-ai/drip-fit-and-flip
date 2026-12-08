import { ChevronsUp, Star, Truck } from "lucide-react";
import type { CatalogProduct } from "@/hooks/use-drip-data";
import { formatPrice } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export function ProductCard({ p, variantIndex }: { p: CatalogProduct; variantIndex: number }) {
  const v = p.variants[variantIndex % p.variants.length];
  if (!v) return null;
  return (
    <div className="relative size-full bg-card">
      <img src={p.image} alt={p.name} className="size-full object-cover" draggable={false} />
      <div className="scrim-top absolute inset-x-0 top-0 h-28" />
      <div className="scrim absolute inset-0" />

      <div className="absolute inset-x-4 top-4 flex items-center justify-between">
        <span className="bg-signal rounded-full px-3 py-1.5 font-label text-[10px] font-extrabold text-primary-foreground">
          <span className="mr-1.5" aria-hidden="true">✦</span>{p.match}% your vibe
        </span>
        <div className="glass-flat flex items-center gap-1.5 rounded-full px-3 py-2">
          {p.variants.map((_, i) => (
            <span
              key={i}
              className={cn("h-1.5 rounded-full transition-all", i === variantIndex % p.variants.length ? "w-5 bg-primary" : "w-1.5 bg-foreground/40")}
            />
          ))}
        </div>
      </div>

      <div className="product-details absolute inset-x-0 bottom-0 p-6">
        <div>
          <div className="mb-2 flex items-center gap-2 font-label text-[11px] font-extrabold text-primary"><span className="h-px w-6 bg-primary" />{v.brand}</div>
          <div className="product-title font-display text-[3.4rem] leading-[0.93] tracking-tight">{p.name}</div>
          <div className="mt-3 flex items-center gap-3">
            <span className="text-2xl font-bold">{formatPrice(v.price)}</span>
            <span className="flex items-center gap-1 text-xs text-foreground/80">
              <Star className="size-3.5 fill-primary text-primary" /> {v.rating}
            </span>
            <span className="flex items-center gap-1 text-xs text-foreground/80">
              <Truck className="size-3.5" /> {v.delivery}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {[...new Set([v.fit, ...p.tags])].map((t) => (
              <span key={t} className="glass-flat rounded-full px-2.5 py-1 text-[11px]">
                {t}
              </span>
            ))}
          </div>
        </div>
        {p.variants.length > 1 && (
          <div className="mt-4 flex items-center justify-center gap-1.5 font-label text-[9px] font-bold text-foreground/60">
            <ChevronsUp className="size-3.5" /> Same piece. New brand. Swipe up.
          </div>
        )}
      </div>
    </div>
  );
}

