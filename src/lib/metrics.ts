import type { Cliente, MetricRange, MetricsSettings, Segment } from "./types";

export function calcularAOV(cliente: Cliente): number {
  const total = cliente.vendas.reduce((acc: number, v) => acc + v.valor, 0);
  return cliente.vendas.length ? total / cliente.vendas.length : 0;
}

export function calcularFrequencia(
  cliente: Cliente,
  windowDays: number = 365
): number {
  const now = new Date();
  const cutoff = new Date(now.getTime() - windowDays * 24 * 60 * 60 * 1000);
  return cliente.visitas.filter((v) => new Date(v.data) >= cutoff).length;
}

export function diasDesdeUltimaVisita(cliente: Cliente): number {
  if (!cliente.visitas.length) return Infinity;
  const lastVisit = new Date(
    Math.max(...cliente.visitas.map((v) => new Date(v.data).getTime()))
  );
  const now = new Date();
  return Math.floor(
    (now.getTime() - lastVisit.getTime()) / (24 * 60 * 60 * 1000)
  );
}

export function calcularLTV(
  cliente: Cliente,
  settings: MetricsSettings,
  windowDays?: number
): number {
  const aov = calcularAOV(cliente);
  const freq = calcularFrequencia(cliente, windowDays);
  return aov * freq * settings.lifetimeYears;
}

export function classificarSegmento(
  cliente: Cliente,
  settings?: MetricsSettings
): Segment {
  const aov = calcularAOV(cliente);
  const freq = calcularFrequencia(cliente);
  const diasUltima = diasDesdeUltimaVisita(cliente);

  // Prefer settings.segmentCriteria if provided
  const criteria = settings?.segmentCriteria;
  if (criteria) {
    if (aov >= criteria.VIP.minAOV && freq >= criteria.VIP.minFrequency)
      return "VIP";
    if (
      aov >= criteria.Promissor.minAOV &&
      freq >= criteria.Promissor.minFrequency
    )
      return "Promissor";
    if (
      freq >= criteria.Esporadico.minFrequency &&
      freq <= criteria.Esporadico.maxFrequency
    )
      return "Esporadicos";
  } else {
    if (aov > 600 && freq > 12) return "VIP";
    // Promissor não existia antes
    if (freq > 6) return "Ativos";
    if (freq >= 2 && freq <= 5) return "Esporadicos";
  }
  if (freq > 6) return "Ativos";
  if (freq === 1) return "EmAtencao";
  if (diasUltima > 90) return "RiscoChurn";
  return "EmAtencao"; // default
}

export function rotularPorFaixa(valor: number, ranges: MetricRange[]): string {
  for (const range of ranges) {
    if (valor >= range.min && (range.max === null || valor <= range.max)) {
      return range.label;
    }
  }
  return "Fora de faixa";
}
