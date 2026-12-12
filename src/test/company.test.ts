import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { contact, openingHours, reviews } from "@/lib/company";
it("informa os dois períodos de segunda a sexta", () => {
  expect(openingHours.find((entry) => entry.days === "Segunda a sexta")?.periods).toBe("08h às 12h · 13h às 18h");
});
it("informa atendimento aos sábados das 8 às 12", () => {
  expect(openingHours.find((entry) => entry.days === "Sábado")?.periods).toBe("08h às 12h");
});
it("mostra o endereço e o contato oficiais no rodapé", () => {
  expect(contact.address).toBe("Rua Eduardo Manoel da Rosa, 299 - Serraria");
  expect(contact.city).toBe("São José / SC");
  expect(contact.phone).toBe("(48) 98837-4819");
  expect(contact.instagram).toBe("@aguiadouradauniformes");
});
it("mostra os horários de segunda a sexta e de sábado no rodapé", () => {
  expect(contact.hours).toEqual(["Seg — Sex, 08h às 18h", "Sáb, 08h às 12h"]);
});
it("aponta o mapa para o ponto oficial da fábrica", () => {
  expect(contact.mapUrl).toBe("https://maps.app.goo.gl/nv6YSatuDArwxLuB6");
  expect(contact.mapEmbedUrl).toContain("output=embed");
  expect(contact.mapEmbedUrl).toContain("-27.5414976,-48.6406757");
});
it("publica as nove avaliações escritas recuperadas do Google", () => {
  expect(reviews.map((review) => review.name)).toEqual([
    "Romulo Conrado",
    "Thaís Sousa",
    "Eduardo Alves",
    "Bruna Cristina Oliveira",
    "Vany Silva",
    "Paulo Henrique",
    "Rui Silva",
    "Josi Manutenção",
    "Uitajuci dias da costa",
  ]);
});
it("usa uma foto pública local e o comentário original em cada avaliação", () => {
  for (const review of reviews) {
    expect(review.photo).toMatch(/^\/images\/[^/]+\.png$/);
    expect(existsSync(`public${review.photo}`)).toBe(true);
    expect(review.text.length).toBeGreaterThan(0);
    expect(review.text).not.toContain("(Translated by Google)");
  }
});
it("substitui Eloir pela avaliação mais recente de Romulo Conrado", () => {
  expect(reviews.some((review) => /eloir/i.test(review.name))).toBe(false);
  expect(reviews.find((review) => review.name === "Romulo Conrado")).toMatchObject({
    photo: "/images/romulo-conrado.png",
    text: "Foi muito atenciosos. Muito claros na negociação. Gostamos muuuiiito e futuramente faremos mais projetos com eles.",
  });
});