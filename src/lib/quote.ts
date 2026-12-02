import { z } from "zod";
import { catalog } from "./catalog";

export const categories = catalog.map((category) => category.name) as [string, ...string[]];
export const whatsappNumber = "5548988374819";
export const minimumOrder = 10;
export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome ou empresa.").max(100, "Use até 100 caracteres."),
  phone: z.string().trim().max(22).refine((value) => /^\+?[\d\s().-]+$/.test(value) && value.replace(/\D/g, "").length >= 10 && value.replace(/\D/g, "").length <= 13, "Informe um WhatsApp válido com DDD."),
  category: z.array(z.enum(categories, { error: "Selecione um tipo de peça válido." })).min(1, "Selecione pelo menos um tipo de peça.").transform((values) => [...new Set(values)]),
  quantity: z.coerce.number().int("Informe uma quantidade inteira.").min(minimumOrder, `O pedido mínimo é de ${minimumOrder} peças.`).max(100000, "Para volumes maiores, fale diretamente conosco."),
  coupon: z.string().trim().max(50, "Use até 50 caracteres.").default(""),
  notes: z.string().trim().max(1000, "Use até 1.000 caracteres."),
});
export type Quote = z.infer<typeof quoteSchema>;
export function whatsappUrl(message = "Olá! Gostaria de solicitar um orçamento para roupas e uniformes personalizados.") {
  const text = z.string().trim().min(1).max(2000).parse(message);
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}
export function quoteUrl(input: unknown) {
  const quote = quoteSchema.parse(input);
  return whatsappUrl(["Olá, Águia Dourada! Gostaria de solicitar um orçamento.", "", `Nome / Empresa: ${quote.name}`, `WhatsApp: ${quote.phone}`, `Tipo de peça: ${quote.category.join(", ")}`, `Quantidade estimada: ${quote.quantity} peças`, `Cupom de desconto: ${quote.coupon || "Não informado"}`, `Observações: ${quote.notes || "Não informadas"}`].join("\n"));
}