import { imageFor } from "@/lib/images";

export const styleEdits = [
  { slug: "streetwear", name: "Streetwear", eyebrow: "Off-duty energy", title: "Own the street.", description: "Big silhouettes. Good layers. Sneakers that do the talking.", image: imageFor("look-street"), pieces: ["Heavyweight Boxy Tee", "Light-Wash Baggy", "Vintage Trucker", "Retro Runner 530", "Cropped Biker"], note: "" },
  { slug: "formalwear", name: "Formalwear", eyebrow: "Quiet confidence", title: "Dress with intent.", description: "Clean lines and considered pieces for your polished side.", image: imageFor("look-tailored"), pieces: ["Oversized Oxford", "Band-Collar Linen", "Rib-Knit Midi", "Champagne Slip"], note: "" },
  { slug: "wedding-wear", name: "Wedding wear", eyebrow: "The celebration edit", title: "Be a lovely guest.", description: "Soft textures, flowing shapes and a little occasion-worthy shine.", image: imageFor("dress-satin"), pieces: ["Champagne Slip", "Terracotta Tiered Maxi"], note: "A wedding-guest edit from our current pieces. Bridal and traditional occasionwear aren’t in this collection yet." },
  { slug: "casual", name: "Casual wear", eyebrow: "Everyday, elevated", title: "Easy looks good.", description: "The comfortable favourites you’ll reach for again and again.", image: imageFor("shirt-oxford"), pieces: ["Heavyweight Boxy Tee", "Oversized Oxford", "Raw Selvedge Straight", "Clean Court Low", "Rib-Knit Midi"], note: "" },
  { slug: "resort", name: "Resort wear", eyebrow: "A slower state of mind", title: "Out of office.", description: "Breezy linen, sun-washed colours and room to breathe.", image: imageFor("look-linen"), pieces: ["Band-Collar Linen", "Retro Camp Collar", "Terracotta Tiered Maxi", "Suede Terrace"], note: "" },
  { slug: "y2k", name: "Y2K", eyebrow: "More is more", title: "Main character fits.", description: "Playful proportions, throwback denim and statement layers.", image: imageFor("look-y2k"), pieces: ["Washed Black Flare", "Light-Wash Baggy", "Cropped Biker", "Retro Runner 530"], note: "" },
];

export const getStyleEdit = (slug: string) => styleEdits.find((edit) => edit.slug === slug);

/** Editorial selection only; IDs, prices and available brands still come from the catalog. */
export function piecesForStyle<T extends { name: string }>(items: T[], edit: { pieces: string[] }): T[] {
  return items.filter((item) => edit.pieces.includes(item.name));
}