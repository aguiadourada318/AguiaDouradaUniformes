import { describe, expect, it } from "vitest";
import { quoteUrl, quoteSchema, whatsappUrl } from "@/lib/quote";
const valid = { name: "Empresa Exemplo", phone: "(48) 98837-4819", category: "Uniformes Empresariais", quantity: 50, notes: "Cor verde & estampa frontal" };
describe("Orçamento pelo WhatsApp", () => {
  it("usa o número oficial informado", () => expect(new URL(whatsappUrl()).pathname).toBe("/5548988374819"));
  it("inclui todos os dados em uma mensagem codificada", () => {
    const text = new URL(quoteUrl(valid)).searchParams.get("text");
    expect(text).toContain("Nome / Empresa: Empresa Exemplo");
    expect(text).toContain("WhatsApp: (48) 98837-4819");
    expect(text).toContain("Tipo de peça: Uniformes Empresariais");
    expect(text).toContain("Quantidade estimada: 50 peças");
    expect(text).toContain("Cor verde & estampa frontal");
  });
  it("rejeita telefone inválido", () => expect(quoteSchema.safeParse({ ...valid, phone: "abc" }).success).toBe(false));
  it("rejeita quantidade fracionada", () => expect(quoteSchema.safeParse({ ...valid, quantity: 1.5 }).success).toBe(false));
  it("rejeita categoria não prevista", () => expect(quoteSchema.safeParse({ ...valid, category: "Outra" }).success).toBe(false));
});