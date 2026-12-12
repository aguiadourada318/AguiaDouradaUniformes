// Medidas da camiseta unissex de manga curta informadas pela Águia Dourada (guia de medidas enviado pelo cliente).
export type SizeRow = { size: string; height: number; width: number; sleeve: number };

// O guia vale apenas para a camiseta unissex de manga curta.
export function hasSizeChart(productName: string) {
  return productName === "Camiseta Manga Curta";
}

export const tshirtSizes: SizeRow[] = [
  { size: "P", height: 71, width: 52, sleeve: 22 },
  { size: "M", height: 74, width: 57, sleeve: 26 },
  { size: "G", height: 78, width: 59, sleeve: 27 },
  { size: "GG", height: 81, width: 63, sleeve: 29 },
  { size: "EXG", height: 86, width: 68, sleeve: 30 },
  { size: "EXGG", height: 88, width: 71, sleeve: 32 },
];
