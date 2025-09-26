import { useMemo } from "react";
import {
  calcularAOV,
  calcularFrequencia,
  calcularLTV,
  classificarSegmento,
} from "../lib/metrics";
import { Cliente, MetricsSettings } from "../lib/types";

export type LtvMetrics = {
  ticketMedio: number;
  frequenciaMedia: number;
  retencaoMediaMeses: number;
  ltvMedio: number;
  contagemPorSegmento: {
    VIP: number;
    ATIVOS: number;
    ATENCAO: number;
    ESPORADICOS: number;
  };
};

export function useLtvMetrics(
  clients: Cliente[],
  settings: MetricsSettings,
  windowDays: number
): LtvMetrics {
  return useMemo(() => {
    if (!clients || clients.length === 0) {
      return {
        ticketMedio: 0,
        frequenciaMedia: 0,
        retencaoMediaMeses: 0,
        ltvMedio: 0,
        contagemPorSegmento: {
          VIP: 0,
          ATIVOS: 0,
          ATENCAO: 0,
          ESPORADICOS: 0,
        },
      };
    }

    // Ticket Médio
    const aovs = clients
      .map((c) => calcularAOV(c))
      .filter((aov) => typeof aov === "number" && !isNaN(aov) && aov > 0);
    const ticketMedio =
      aovs.length > 0 ? aovs.reduce((a, b) => a + b, 0) / aovs.length : 0;

    // Frequência Média
    const frequencias = clients
      .map((c) => calcularFrequencia(c, windowDays))
      .filter((f) => typeof f === "number" && !isNaN(f) && f > 0);
    const frequenciaMedia =
      frequencias.length > 0
        ? frequencias.reduce((a, b) => a + b, 0) / frequencias.length
        : 0;

    // Retenção Média em Meses
    const meses = clients.map((c) => {
      if (!c.vendas || c.vendas.length === 0) return 0;
      const datas = c.vendas.map((v) => new Date(v.data));
      const min = Math.min(...datas.map((d) => d.getTime()));
      const max = Math.max(...datas.map((d) => d.getTime()));
      if (min === max) return 0;
      const diffMs = max - min;
      const diffMeses = diffMs / (1000 * 60 * 60 * 24 * 30.44); // 30.44 = média de dias por mês
      return diffMeses;
    });
    const retencaoMediaMeses =
      meses.length > 0 ? meses.reduce((a, b) => a + b, 0) / meses.length : 0;

    // LTV Médio
    const ltvs = clients
      .map((c) => calcularLTV(c, settings, windowDays))
      .filter((ltv) => typeof ltv === "number" && !isNaN(ltv) && ltv > 0);
    const ltvMedio =
      ltvs.length > 0 ? ltvs.reduce((a, b) => a + b, 0) / ltvs.length : 0;

    // Contagem por Segmento
    const contagem: Record<string, number> = {};
    clients.forEach((c) => {
      const seg =
        classificarSegmento(c, settings)?.toUpperCase?.() || "ESPORADICOS";
      if (!contagem[seg]) contagem[seg] = 0;
      contagem[seg]++;
    });
    const contagemPorSegmento = {
      VIP: contagem["VIP"] || 0,
      ATIVOS: contagem["ATIVOS"] || 0,
      ATENCAO: contagem["ATENCAO"] || 0,
      ESPORADICOS: contagem["ESPORADICOS"] || 0,
    };

    return {
      ticketMedio,
      frequenciaMedia,
      retencaoMediaMeses,
      ltvMedio,
      contagemPorSegmento,
    };
  }, [clients, settings, windowDays]);
}
