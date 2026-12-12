import { describe, expect, it } from "vitest";
import { tshirtSizes } from "@/lib/size-chart";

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
