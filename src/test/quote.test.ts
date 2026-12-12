import { describe, expect, it } from "vitest";
import { minimumOrder, quoteErrors, quoteMissingFields, quoteUrl, quoteSchema, whatsappUrl, productQuoteUrl } from "@/lib/quote";
const valid = { name: "Empresa Exemplo", phone: "(48) 98837-4819", category: ["Camisas Polo"], quantity: 50, notes: "Cor verde & estampa frontal" };
const empty = { name: "", phone: "", category: [], quantity: "", coupon: "", notes: "" };
describe("Orçamento pelo WhatsApp", () => {
  it("aponta os quatro campos obrigatórios quando o formulário está vazio", () => {
    expect(quoteErrors(empty)).toEqual({
      name: "Informe seu nome ou empresa.",
      phone: "Informe um WhatsApp válido com DDD.",
      category: "Selecione pelo menos um tipo de peça.",
      quantity: "Informe a quantidade desejada.",
    });
    expect(quoteMissingFields(empty)).toEqual(["Nome / Empresa", "WhatsApp", "Tipo de peça", "Quantidade estimada"]);
  });
  it("libera o envio somente com todos os dados obrigatórios preenchidos", () => {
    expect(quoteErrors(valid)).toEqual({});
    expect(quoteMissingFields(valid)).toEqual([]);
    expect(quoteMissingFields({ ...valid, quantity: 5 })).toEqual(["Quantidade estimada"]);
  });
  it("identifica a origem do contato nos botões e no formulário", () => {
    for (const url of [whatsappUrl(), quoteUrl(valid)]) {
      expect(new URL(url).searchParams.get("text")).toMatch(/^Olá, vim do site e gostaria de fazer um orçamento\./);
    }
  });
  it("usa o número oficial informado", () => expect(new URL(whatsappUrl()).pathname).toBe("/5548988374819"));
  it("inclui todos os dados em uma mensagem codificada", () => {
    const text = new URL(quoteUrl(valid)).searchParams.get("text");
    expect(text).toContain("Nome / Empresa: Empresa Exemplo");
    expect(text).toContain("WhatsApp: (48) 98837-4819");
    expect(text).toContain("Tipo de peça: Camisas Polo");
    expect(text).toContain("Quantidade estimada: 50 peças");
    expect(text).toContain("Cor verde & estampa frontal");
  });
  it("inclui o cupom de desconto informado na mensagem", () => {
    const text = new URL(quoteUrl({ ...valid, coupon: "AGUIA10" })).searchParams.get("text");
    expect(text).toContain("Cupom de desconto: AGUIA10");
  });
  it("permite solicitar orçamento sem informar cupom", () => {
    const result = quoteSchema.safeParse(valid);
    expect(result.success).toBe(true);
    expect(new URL(quoteUrl(valid)).searchParams.get("text")).toContain("Cupom de desconto: Não informado");
  });
  it("rejeita telefone inválido", () => expect(quoteSchema.safeParse({ ...valid, phone: "abc" }).success).toBe(false));
  it("rejeita quantidade fracionada", () => expect(quoteSchema.safeParse({ ...valid, quantity: 1.5 }).success).toBe(false));
  it("exige o pedido mínimo de 10 peças", () => {
    expect(minimumOrder).toBe(10);
    const short = quoteSchema.safeParse({ ...valid, quantity: 9 });
    expect(short.success).toBe(false);
    expect(short.error?.issues[0]?.message).toBe("O pedido mínimo é de 10 peças.");
    expect(quoteSchema.safeParse({ ...valid, quantity: 10 }).success).toBe(true);
  });
  it("permite vários tipos de peça e envia todos pelo WhatsApp", () => {
    const input = { ...valid, category: ["Camisetas", "Camisas Polo", "Jaquetas"] };
    expect(quoteSchema.safeParse(input).success).toBe(true);
    expect(new URL(quoteUrl(input)).searchParams.get("text")).toContain("Tipo de peça: Camisetas, Camisas Polo, Jaquetas");
  });
  it("exige pelo menos um tipo de peça", () => expect(quoteSchema.safeParse({ ...valid, category: [] }).success).toBe(false));
  it("rejeita categoria não prevista entre as selecionadas", () => expect(quoteSchema.safeParse({ ...valid, category: ["Camisas Polo", "Outra"] }).success).toBe(false));
});
describe("orçamento por produto", () => {
  it("cita o nome do produto na mensagem do WhatsApp", () => {
    const url = new URL(productQuoteUrl("Camiseta Polo · Piquet"));
    const text = url.searchParams.get("text") ?? "";
    expect(text.startsWith("Olá, vim do site e gostaria de fazer um orçamento.")).toBe(false);
    expect(text).toContain("Camiseta Polo · Piquet");
    expect(text.startsWith("Olá, vim do site e gostaria de fazer um orçamento")).toBe(true);
  });
});
