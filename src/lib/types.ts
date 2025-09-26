export type MetricRange = { label: string; min: number; max: number | null };

import type { SegmentCriteria } from "./segmentCriteria";

export type MetricsSettings = {
  version: number;
  visitPeriods: MetricRange[]; // 1–30, 31–60, 61–90, 90+
  frequencyRanges: MetricRange[]; // 0–1, 2–5, 6–12, 13+
  ticketRanges: MetricRange[]; // 0–100, 100–300, 300–600, 600+
  lifetimeYears: number; // 3
  cac: number; // input manual/slider
  vertical: "petshop" | "clinica" | "agro";
  segmentCriteria: SegmentCriteria;
};

export type Visita = { data: string; canalAquisição?: string };
export type Venda = { data: string; valor: number; margemOpcional?: number };

export type Cliente = {
  id: string;
  nomeTutor: string;
  nomePet: string;
  especie: string;
  fidelidade: number;
  visitas: Visita[];
  vendas: Venda[];
  tags: string[];
};

export type Segment =
  | "VIP"
  | "Promissor"
  | "Ativos"
  | "Esporadicos"
  | "EmAtencao"
  | "RiscoChurn";
