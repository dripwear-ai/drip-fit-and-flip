type Props = { index: number; total: number; label: string };

/** Presentation only: uses the deck's existing position, never stores swipe state. */
export function DeckProgress({ index, total, label }: Props) {
  return (
    <div className="shrink-0 px-5 pb-3 pt-1">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="font-label text-[9px] font-extrabold text-primary">{label}</span>
        <span className="text-[10px] tabular-nums text-muted-foreground">
          {total ? `${Math.min(index + 1, total)} / ${total}` : "Curating your edit…"}
        </span>
      </div>
      <div className="flex gap-1" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`h-0.5 flex-1 rounded-full transition-colors ${i <= index ? "bg-primary" : "bg-foreground/15"}`} />
        ))}
      </div>
    </div>
  );
}