import { describe, expect, it } from "vitest";
import { catalog } from "@/lib/catalog";

const camisetas = catalog.find((category) => category.name === "Camisetas");

function product(detail: string) {
  const item = camisetas?.products.find((p) => p.detail === detail);
  if (!item) throw new Error(`Produto ausente: ${detail}`);
  return item;
}

describe("catálogo de camisetas", () => {
  it("mostra duas fotos na Camiseta Manga Curta Malha 100% Algodão", () => {
    const photos = product("Malha 100% Algodão").photos;
    expect(photos).toHaveLength(2);
    expect(photos[1]).toContain("camiseta-algodao-costas");
  });

  it("mantém as duas fotos na Camiseta Manga Curta Malha PP 100% Poliéster", () => {
    const photos = product("Malha PP 100% Poliéster").photos;
    expect(photos).toHaveLength(2);
    expect(photos[1]).toContain("camiseta-pp-detalhes");
  });

  it("mostra duas fotos na Camiseta Manga Curta Malha Dry Fit sem Elastano", () => {
    const photos = product("Malha Dry Fit sem Elastano").photos;
    expect(photos).toHaveLength(2);
    expect(photos[1]).toContain("camiseta-dryfit-2");
  });

  it("mantém as duas fotos na Camiseta Manga Curta Malha Dry Fit com Elastano", () => {
    const photos = product("Malha Dry Fit com Elastano").photos;
    expect(photos).toHaveLength(2);
    expect(photos[1]).toContain("camiseta-dryfit-elastano-costas");
  });
});
