import { useMemo } from "react";
import { calcularLTV } from "../lib/metrics";
import { Cliente, MetricsSettings } from "../lib/types";

export type LtvSeriesItem = {
  mesISO: string; // YYYY-MM
  ltvMedio: number;
  ltvTotal: number;
};

function getMonthISO(date: Date): string {
  return date.toISOString().slice(0, 7); // YYYY-MM
}

function getLastMonths(monthsBack: number): string[] {
  const now = new Date();
  const months: string[] = [];
  for (let i = monthsBack - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push(getMonthISO(d));
  }
  return months;
}

export function useLtvSeries(
  clients: Cliente[],
  settings: MetricsSettings,
  windowDays: number,
  monthsBack: number = 12
): LtvSeriesItem[] {
  return useMemo(() => {
    const months = getLastMonths(monthsBack);
    // Agrupar clientes por mês de venda/visita
    const clientesPorMes: Record<string, Cliente[]> = {};
    months.forEach((m) => (clientesPorMes[m] = []));

    clients.forEach((cliente) => {
      // Pega todas as datas de vendas ou visitas
      const datas =
        cliente.vendas && cliente.vendas.length > 0
          ? cliente.vendas.map((v) => new Date(v.data))
          : cliente.visitas && cliente.visitas.length > 0
          ? cliente.visitas.map((v) => new Date(v.data))
          : [];
      // Marca todos os meses em que o cliente teve transação
      const mesesCliente = new Set(datas.map(getMonthISO));
      mesesCliente.forEach((mes) => {
        if (clientesPorMes[mes]) clientesPorMes[mes].push(cliente);
      });
    });

    // Para cada mês, calcular ltvTotal e ltvMedio
    const series: LtvSeriesItem[] = months.map((mesISO) => {
      const clientesNoMes = clientesPorMes[mesISO] || [];
      // Para cada cliente, somar vendas do mês
      let ltvTotal = 0;
      clientesNoMes.forEach((cliente) => {
        // Filtra vendas/visitas do mês
        const vendasMes = (cliente.vendas || []).filter(
          (v) => getMonthISO(new Date(v.data)) === mesISO
        );
        // Se não houver vendas, pode usar visitas (se existir)
        // Para LTV mensal, soma apenas vendas do mês
        const valorVendas = vendasMes.reduce(
          (sum, v) => sum + (v.valor || 0),
          0
        );
        ltvTotal += valorVendas;
      });
      const ltvMedio =
        clientesNoMes.length > 0 ? ltvTotal / clientesNoMes.length : 0;
      return { mesISO, ltvMedio, ltvTotal };
    });
    return series;
  }, [clients, settings, windowDays, monthsBack]);
}
