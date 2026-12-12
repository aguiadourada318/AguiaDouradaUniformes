import { describe, expect, it } from "vitest";
import { catalog } from "@/lib/catalog";
import { hasSizeChart, tshirtSizes } from "@/lib/size-chart";

const products = catalog.flatMap((category) =>
  category.products.map((product) => ({ category: category.name, name: product.name, detail: product.detail })),
);

describe("botão Ver medidas nos cards de produto", () => {
  it("aparece nas cinco camisetas manga curtas e em mais nenhuma peça", () => {
    const withChart = products.filter((product) => hasSizeChart(product.name));
    expect(withChart.map((product) => `${product.category} · ${product.name} · ${product.detail}`)).toEqual([
      "Camisetas · Camiseta Manga Curta · Malha PV",
      "Camisetas · Camiseta Manga Curta · Malha PP 100% Poliéster",
      "Camisetas · Camiseta Manga Curta · Malha 100% Algodão",
      "Camisetas · Camiseta Manga Curta · Malha Dry Fit com Elastano",
      "Camisetas · Camiseta Manga Curta · Malha Dry Fit sem Elastano",
    ]);
  });

  it("não vale para baby look, manga longa nem peças de outras categorias", () => {
    expect(products.filter((product) => hasSizeChart(product.name)).some((product) => product.name.includes("Baby Look"))).toBe(false);
    expect(products.filter((product) => hasSizeChart(product.name)).some((product) => product.name.includes("Manga Longa"))).toBe(false);
    expect(products.filter((product) => hasSizeChart(product.name)).every((product) => product.category === "Camisetas")).toBe(true);
  });
});

describe("guia de medidas da camiseta unissex manga curta", () => {
  it("traz os seis tamanhos informados pela Águia Dourada, na ordem", () => {
    expect(tshirtSizes.map((row) => row.size)).toEqual(["P", "M", "G", "GG", "EXG", "EXGG"]);
  });

  it("mantém as medidas em centímetros de cada tamanho", () => {
    expect(tshirtSizes).toEqual([
      { size: "P", height: 71, width: 52, sleeve: 22 },
      { size: "M", height: 74, width: 57, sleeve: 26 },
      { size: "G", height: 78, width: 59, sleeve: 27 },
      { size: "GG", height: 81, width: 63, sleeve: 29 },
      { size: "EXG", height: 86, width: 68, sleeve: 30 },
      { size: "EXGG", height: 88, width: 71, sleeve: 32 },
    ]);
  });

  it("aumenta altura, largura e manga do P ao EXGG", () => {
    for (const key of ["height", "width", "sleeve"] as const) {
      const values = tshirtSizes.map((row) => row[key]);
      expect(values.every((value, index) => index === 0 || value > (values[index - 1] ?? value))).toBe(true);
    }
  });
});
