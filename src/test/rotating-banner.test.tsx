import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { RotatingBanner } from "@/components/rotating-banner";

afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });
const slides = [<p key="a">Foto A</p>, <p key="b">Foto B</p>, <p key="c">Foto C</p>];
const currentIndex = () => screen.getByRole("button", { name: /Mostrar item.*Fotos/ , current: true }).getAttribute("aria-label");
it("avança automaticamente e permite pausar a rotação", () => {
  vi.useFakeTimers();
  render(<RotatingBanner label="Fotos" slides={slides} variant="photos"/>);
  act(() => { vi.advanceTimersByTime(7000); });
  expect(currentIndex()).toBe("Mostrar item 2 — Fotos");
  fireEvent.click(screen.getByRole("button", { name: "Pausar — Fotos" }));
  act(() => { vi.advanceTimersByTime(14000); });
  expect(currentIndex()).toBe("Mostrar item 2 — Fotos");
});
it("navega em ciclo e para o automático ao escolher manualmente", () => {
  vi.useFakeTimers();
  render(<RotatingBanner label="Fotos" slides={slides} variant="photos"/>);
  fireEvent.click(screen.getByRole("button", { name: "Anterior — Fotos" }));
  expect(currentIndex()).toBe("Mostrar item 3 — Fotos");
  fireEvent.click(screen.getByRole("button", { name: "Próximo — Fotos" }));
  expect(currentIndex()).toBe("Mostrar item 1 — Fotos");
  act(() => { vi.advanceTimersByTime(14000); });
  expect(currentIndex()).toBe("Mostrar item 1 — Fotos");
});
it("não inicia automaticamente com preferência por movimento reduzido", () => {
  vi.useFakeTimers();
  vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList);
  render(<RotatingBanner label="Fotos" slides={slides} variant="photos"/>);
  act(() => { vi.advanceTimersByTime(14000); });
  expect(currentIndex()).toBe("Mostrar item 1 — Fotos");
  expect(screen.getByRole("button", { name: "Reproduzir — Fotos" })).toBeInTheDocument();
});