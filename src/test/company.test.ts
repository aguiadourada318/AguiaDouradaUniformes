import { expect, it } from "vitest";
import { openingHours } from "@/lib/company";
it("informa os dois períodos de segunda a sexta", () => {
  expect(openingHours.find((entry) => entry.days === "Segunda a sexta")?.periods).toBe("08h às 12h · 13h às 18h");
});
it("informa atendimento aos sábados das 8 às 12", () => {
  expect(openingHours.find((entry) => entry.days === "Sábado")?.periods).toBe("08h às 12h");
});