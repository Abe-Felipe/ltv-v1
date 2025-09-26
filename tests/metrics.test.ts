import { describe, it, expect } from "@jest/globals";
import {
  calcularAOV,
  calcularFrequencia,
  calcularLTV,
  classificarSegmento,
  rotularPorFaixa,
} from "../src/lib/metrics";
import type { Cliente, MetricsSettings } from "../src/lib/types";

const mockSettings: MetricsSettings = {
  version: 1,
  visitPeriods: [
    { label: "1–30", min: 1, max: 30 },
    { label: "31–60", min: 31, max: 60 },
    { label: "61–90", min: 61, max: 90 },
    { label: "90+", min: 90, max: null },
  ],
  frequencyRanges: [
    { label: "0–1", min: 0, max: 1 },
    { label: "2–5", min: 2, max: 5 },
    { label: "6–12", min: 6, max: 12 },
    { label: "13+", min: 13, max: null },
  ],
  ticketRanges: [
    { label: "0–100", min: 0, max: 100 },
    { label: "100–300", min: 100, max: 300 },
    { label: "300–600", min: 300, max: 600 },
    { label: "600+", min: 600, max: null },
  ],
  lifetimeYears: 3,
  cac: 100,
  vertical: "petshop",
};

const mockCliente: Cliente = {
  id: "1",
  nomeTutor: "Ana",
  nomePet: "Rex",
  especie: "Cão",
  fidelidade: 3,
  visitas: [
    { data: "2025-09-01" },
    { data: "2025-08-01" },
    { data: "2025-07-01" },
  ],
  vendas: [
    { data: "2025-09-01", valor: 150 },
    { data: "2025-08-01", valor: 120 },
  ],
  tags: ["VIP"],
};

describe("calcularAOV", () => {
  it("calcula AOV corretamente", () => {
    const aov = calcularAOV(mockCliente);
    expect(aov).toBe(135); // (150 + 120) / 2
  });

  it("retorna 0 para cliente sem vendas", () => {
    const clienteSemVendas: Cliente = { ...mockCliente, vendas: [] };
    const aov = calcularAOV(clienteSemVendas);
    expect(aov).toBe(0);
  });
});

describe("calcularFrequencia", () => {
  it("calcula frequência nos últimos 365 dias", () => {
    const freq = calcularFrequencia(mockCliente);
    expect(freq).toBe(3); // 3 visitas
  });

  it("calcula frequência com windowDays customizado", () => {
    const freq = calcularFrequencia(mockCliente, 30);
    expect(freq).toBe(1); // Apenas a visita de 2025-09-01
  });
});

describe("calcularLTV", () => {
  it("calcula LTV corretamente", () => {
    const ltv = calcularLTV(mockCliente, mockSettings);
    expect(ltv).toBe(135 * 3 * 3); // AOV * freq * lifetimeYears
  });
});

describe("classificarSegmento", () => {
  it("classifica como VIP", () => {
    const clienteVip: Cliente = {
      ...mockCliente,
      vendas: [
        { data: "2025-09-01", valor: 700 },
        { data: "2025-08-01", valor: 650 },
      ],
    };
    const segment = classificarSegmento(clienteVip, mockSettings);
    expect(segment).toBe("VIP");
  });

  it("classifica como Ativos", () => {
    const segment = classificarSegmento(mockCliente, mockSettings);
    expect(segment).toBe("Ativos");
  });

  it("classifica como RiscoChurn", () => {
    const clienteChurn: Cliente = {
      ...mockCliente,
      visitas: [{ data: "2025-01-01" }], // Mais de 90 dias
    };
    const segment = classificarSegmento(clienteChurn, mockSettings);
    expect(segment).toBe("RiscoChurn");
  });
});

describe("rotularPorFaixa", () => {
  it("rotula corretamente dentro da faixa", () => {
    const label = rotularPorFaixa(150, mockSettings.ticketRanges);
    expect(label).toBe("100–300");
  });

  it("rotula como fora de faixa", () => {
    const label = rotularPorFaixa(1000, mockSettings.ticketRanges);
    expect(label).toBe("Fora de faixa");
  });
});
