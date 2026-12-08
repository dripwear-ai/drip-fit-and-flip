import { Button } from "@/components/ui/button";
import { ArrowUp, Heart, RotateCcw, ShoppingBag, X } from "lucide-react";
import type { SwipeDir } from "./SwipeDeck";
import { cn } from "@/lib/utils";

type Props = {
  onAction: (dir: SwipeDir) => void;
  onUndo?: () => void;
  canUndo?: boolean;
  upLabel?: string;
  rightKind?: "heart" | "bag";
  className?: string;
};

export function ActionButtons({ onAction, onUndo, canUndo = false, upLabel, rightKind = "heart", className }: Props) {
  const Right = rightKind === "heart" ? Heart : ShoppingBag;
  return (
    <div className={cn("swipe-controls mx-auto flex w-fit shrink-0 items-center justify-center gap-3 rounded-full border border-border bg-card/90 px-3 py-2", className)}>
      {onUndo && (
        <Button variant="ghost"
          type="button"
          aria-label="Undo last swipe"
          onClick={onUndo}
          disabled={!canUndo}
          className="grid size-10 place-items-center rounded-full text-muted-foreground transition hover:scale-110 hover:text-foreground active:scale-95 disabled:opacity-30 disabled:hover:scale-100"
        >
          <RotateCcw className="size-4" strokeWidth={2.6} />
        </Button>
      )}
      <Button variant="ghost"
        type="button"
        aria-label="Skip"
        onClick={() => onAction("left")}
        className="grid size-14 place-items-center rounded-full border border-nope/25 bg-nope/10 text-nope transition hover:scale-110 hover:bg-nope/20 active:scale-95"
      >
        <X className="size-6" strokeWidth={2.6} />
      </Button>
      {upLabel && (
        <Button variant="ghost"
          type="button"
          aria-label={upLabel}
          onClick={() => onAction("up")}
          className="flex h-11 flex-col items-center justify-center gap-0.5 rounded-full px-2 text-[8px] font-label font-bold text-foreground/80 transition hover:scale-105 hover:text-primary active:scale-95"
        >
          <ArrowUp className="size-4" strokeWidth={2.6} />
          {upLabel}
        </Button>
      )}
      <Button variant="ghost"
        type="button"
        aria-label={rightKind === "heart" ? "Save to wishlist" : "Add to bag"}
        onClick={() => onAction("right")}
        className="bg-signal shadow-glow grid size-16 place-items-center rounded-full text-primary-foreground transition hover:scale-110 active:scale-95"
      >
        <Right className="size-6" strokeWidth={2.6} fill="currentColor" />
      </Button>
    </div>
  );
}
