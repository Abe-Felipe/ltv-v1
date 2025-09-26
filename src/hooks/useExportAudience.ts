import { saveAs } from "file-saver";
import Papa from "papaparse";
import {
  calcularAOV,
  calcularFrequencia,
  diasDesdeUltimaVisita,
  classificarSegmento,
} from "../lib/metrics";
import { useMockData } from "../state/useMockData";
import { useMetricsSettings } from "../state/useMetricsSettings";
import { usePeriodStore } from "../state/usePeriodStore";

export function useExportAudience(filteredClientes?: any[]) {
  const { clientes } = useMockData();
  const { settings } = useMetricsSettings();
  const { windowDays } = usePeriodStore();

  const exportCsv = () => {
    const data = (filteredClientes || clientes).map((c) => ({
      Nome: `${c.nomeTutor} (${c.nomePet})`,
      Segmento: classificarSegmento(c, settings),
      "Ticket Médio": calcularAOV(c).toFixed(2),
      Frequência: calcularFrequencia(c, windowDays),
      "Última Visita": c.visitas.length
        ? diasDesdeUltimaVisita(c) + " dias"
        : "Nunca",
      Tags: c.tags.join(", "),
    }));
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(
      blob,
      `audiencia-clientes-${new Date().toISOString().slice(0, 10)}.csv`
    );
  };

  return { exportCsv };
}
