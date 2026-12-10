import { describe, it, expect } from "vitest";
import { FLEET, brl } from "@/lib/site";

describe("frota de aluguel", () => {
  it("plano mais longo sai mais barato por dia", () => {
    for (const b of FLEET) {
      expect(b.prices.semana / 7).toBeLessThan(b.prices.dia);
      expect(b.prices.mes / 30).toBeLessThan(b.prices.semana / 7);
    }
  });

  it("formata em reais", () => {
    expect(brl(449).replace(/\s/g, " ")).toBe("R$ 449");
  });
});
