import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { catalog, lookbook } from "@/lib/catalog";

const camisetas = catalog.find((category) => category.name === "Camisetas");

function product(detail: string) {
  const item = camisetas?.products.find((p) => p.detail === detail);
  if (!item) throw new Error(`Produto ausente: ${detail}`);
  return item;
}

function productNamed(name: string, detail: string) {
  const item = camisetas?.products.find((p) => p.name === name && p.detail === detail);
  if (!item) throw new Error(`Produto ausente: ${name} ${detail}`);
  return item;
}

const polos = catalog.find((category) => category.name === "Camisas Polo");

function polo(detail: string) {
  const item = polos?.products.find((p) => p.detail === detail);
  if (!item) throw new Error(`Polo ausente: ${detail}`);
  return item;
}

const sociais = catalog.find((category) => category.name === "Camisas Sociais");

function camisete(detail: string) {
  const item = sociais?.products.find((p) => p.name === "Camisete Social Feminina Manga Curta" && p.detail === detail);
  if (!item) throw new Error(`Camisete ausente: ${detail}`);
  return item;
}

describe("catálogo de camisas sociais", () => {
  it("mostra três fotos na Camisete Social Feminina Manga Curta Malha Gabardine", () => {
    const photos = camisete("Malha Gabardine").photos;
    expect(photos).toHaveLength(3);
    expect(photos[2]).toContain("camisete-gabardine-3");
  });
});

describe("catálogo de camisas polo", () => {
  it("mostra quatro fotos na Camisa Polo Manga Curta Malha PV, com a foto da mulher por último", () => {
    const photos = polo("Malha PV").photos;
    expect(photos).toHaveLength(4);
    expect(photos[1]).toContain("polo-pv-costas");
    expect(photos[2]).toContain("polo-pv-detalhe");
    expect(photos[3]).toContain("polo-pv-modelo");
  });

  it("mostra quatro fotos na Camisa Polo Manga Curta Malha Piquet, com a foto da mulher por último", () => {
    const photos = polo("Malha Piquet").photos;
    expect(photos).toHaveLength(4);
    expect(photos[1]).toContain("polo-piquet-costas");
    expect(photos[2]).toContain("polo-piquet-detalhe");
    expect(photos[3]).toContain("polo-piquet-modelo");
  });
});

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

  it("mostra quatro fotos na Camiseta Baby Look Manga Curta Malha 100% Algodão", () => {
    const photos = productNamed("Camiseta Baby Look Manga Curta", "Malha 100% Algodão").photos;
    expect(photos).toHaveLength(4);
    expect(photos[1]).toContain("babylook-algodao-2");
    expect(photos[3]).toContain("babylook-algodao-4");
  });

  it("mantém as duas fotos na Camiseta Manga Curta Malha Dry Fit com Elastano", () => {
    const photos = product("Malha Dry Fit com Elastano").photos;
    expect(photos).toHaveLength(2);
    expect(photos[1]).toContain("camiseta-dryfit-elastano-costas");
  });

  it("mostra quatro fotos na Camiseta Manga Longa Malha PV", () => {
    const photos = productNamed("Camiseta Manga Longa", "Malha PV").photos;
    expect(photos).toHaveLength(4);
    expect(photos[1]).toContain("camiseta-ml-pv-2");
    expect(photos[2]).toContain("camiseta-ml-pv-3");
    expect(photos[3]).toContain("camiseta-ml-pv-4");
  });
});

describe("imagens públicas do catálogo", () => {
  it("usa somente arquivos locais existentes nos produtos e na galeria", () => {
    const photos = [
      ...catalog.flatMap((category) => category.products.flatMap((item) => item.photos)),
      ...lookbook.map((item) => item.image),
    ];
    expect(photos.length).toBeGreaterThan(50);
    for (const photo of photos) {
      expect(photo).toMatch(/^\/images\/[^/]+\.(?:webp|jpg|png)$/);
      expect(existsSync(`public${photo}`)).toBe(true);
    }
  });
});
