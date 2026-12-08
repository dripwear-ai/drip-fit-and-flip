import { describe, expect, it } from "vitest";
import { getStyleEdit, piecesForStyle } from "./style-edits";

describe("style collections", () => {
  it("streetwear selects its pieces and excludes the wedding guest dress", () => {
    const edit = getStyleEdit("streetwear");
    expect(edit).toBeDefined();
    if (!edit) throw new Error("Streetwear edit missing");
    expect(piecesForStyle([{ name: "Light-Wash Baggy" }, { name: "Champagne Slip" }], edit)).toEqual([{ name: "Light-Wash Baggy" }]);
  });
  it("formalwear selects a polished shirt instead of a boxy tee", () => {
    const edit = getStyleEdit("formalwear");
    if (!edit) throw new Error("Formalwear edit missing");
    expect(piecesForStyle([{ name: "Oversized Oxford" }, { name: "Heavyweight Boxy Tee" }], edit)).toEqual([{ name: "Oversized Oxford" }]);
  });
  it("wedding wear includes occasion dresses rather than streetwear denim", () => {
    const edit = getStyleEdit("wedding-wear");
    if (!edit) throw new Error("Wedding edit missing");
    expect(piecesForStyle([{ name: "Champagne Slip" }, { name: "Light-Wash Baggy" }], edit)).toEqual([{ name: "Champagne Slip" }]);
  });
  it("unknown styles have no fallback collection", () => {
    expect(getStyleEdit("unknown")).toBeUndefined();
  });
});