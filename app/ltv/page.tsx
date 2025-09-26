"use client";
import React, { useMemo, useState } from "react";
import { useMockData } from "../../src/state/useMockData";
import { useLtvMetrics } from "../../src/hooks/useLtvMetrics";
import { useLtvSeries } from "../../src/hooks/useLtvSeries";
import KpiCards from "../../components/KpiCards";
import SegmentCards from "../../components/SegmentCards";
import LtvTrendChart from "../../components/LtvTrendChart";
import InsightsPanel from "../../components/InsightsPanel";
import { ClientsTable } from "../../src/components/ClientsTable";
import {
  calcularAOV,
  calcularFrequencia,
  calcularLTV,
  classificarSegmento,
} from "../../src/lib/metrics";
import { useMetricsSettings } from "../../src/state/useMetricsSettings";

const SEGMENTOS = ["VIP", "ATIVOS", "ATENCAO", "ESPORADICOS"] as const;

type Segmento = (typeof SEGMENTOS)[number];

export default function LtvDashboardPage() {
  const { clientes } = useMockData();
  const { settings } = useMetricsSettings();
  const [segmentoSelecionado, setSegmentoSelecionado] =
    useState<Segmento | null>(null);
  const [windowDays, setWindowDays] = useState<number>(365);

  // Enriquecer clientes
  const enrichedClientes = useMemo(
    () =>
      clientes.map((c: any) => {
        const aov = calcularAOV(c) || 0;
        const frequency = calcularFrequencia(c, windowDays) || 0;
        const ltv = calcularLTV(c, settings, windowDays) || 0;
        const lastVisit = c.vendas?.length
          ? Math.max(
              ...c.vendas.map(
                (v: any) => new Date().getTime() - new Date(v.data).getTime()
              )
            )
          : 0;
        const lastVisitDays = lastVisit
          ? Math.round(lastVisit / (1000 * 60 * 60 * 24))
          : 0;
        const segmento = classificarSegmento(c, settings) as Segmento;
        return { ...c, aov, frequency, ltv, lastVisitDays, segmento };
      }),
    [clientes, settings, windowDays]
  );

  // KPIs
  const metrics = useLtvMetrics(enrichedClientes, settings, windowDays);

  // Série temporal
  const series = useLtvSeries(enrichedClientes, settings, windowDays, 12);

  // Filtro por segmento
  const clientesFiltrados = useMemo(() => {
    if (!segmentoSelecionado) return enrichedClientes;
    return enrichedClientes.filter(
      (c: any) => c.segmento === segmentoSelecionado
    );
  }, [enrichedClientes, segmentoSelecionado]);

  // Resumo para SegmentCards
  const resumo = useMemo(() => {
    const r: Record<Segmento, { count: number; ltvMedio: number }> = {
      VIP: { count: 0, ltvMedio: 0 },
      ATIVOS: { count: 0, ltvMedio: 0 },
      ATENCAO: { count: 0, ltvMedio: 0 },
      ESPORADICOS: { count: 0, ltvMedio: 0 },
    };
    SEGMENTOS.forEach((seg) => {
      const segClientes = enrichedClientes.filter(
        (c: any) => c.segmento === seg
      );
      r[seg].count = segClientes.length;
      r[seg].ltvMedio = segClientes.length
        ? segClientes.reduce((sum: number, c: any) => sum + (c.ltv || 0), 0) /
          segClientes.length
        : 0;
    });
    return r;
  }, [enrichedClientes]);

  return (
    <div className="space-y-6">
      {/* KPIs e Segmentos */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCards {...metrics} />
        <SegmentCards
          resumo={resumo}
          selected={segmentoSelecionado}
          onSelect={setSegmentoSelecionado}
        />
      </div>
      {/* Gráfico + Insights */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <LtvTrendChart data={series} />
        </div>
        <InsightsPanel
          clientes={enrichedClientes}
          metrics={{
            ltvMedio: metrics.ltvMedio,
            frequenciaMedia: metrics.frequenciaMedia,
          }}
        />
      </div>
      {/* Tabela de clientes */}
      <ClientsTable clientes={clientesFiltrados} />
    </div>
  );
}
