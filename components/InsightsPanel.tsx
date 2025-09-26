import React from "react";

function percent(num: number, total: number) {
  return total > 0 ? (num / total) * 100 : 0;
}

type ClienteExt = {
  aov: number;
  frequency: number;
  ltv: number;
  lastVisitDays: number;
  segmento: "VIP" | "ATIVOS" | "ATENCAO" | "ESPORADICOS";
};

type Props = {
  clientes: ClienteExt[];
  metrics: { ltvMedio: number; frequenciaMedia: number };
};

const INSIGHT_BADGE =
  "inline-block px-2 py-0.5 rounded text-xs font-semibold bg-blue-100 text-blue-700 mr-2 mb-1";

const InsightsPanel: React.FC<Props> = ({ clientes, metrics }) => {
  const insights: string[] = [];

  // 1. Concentração em VIP
  const totalLtv = clientes.reduce((sum, c) => sum + c.ltv, 0);
  const vips = clientes.filter((c) => c.segmento === "VIP");
  const vipsSorted = [...vips].sort((a, b) => b.ltv - a.ltv);
  const top20Count = Math.max(1, Math.floor(vipsSorted.length * 0.2));
  const topVips = vipsSorted.slice(0, top20Count);
  const topVipsLtv = topVips.reduce((sum, c) => sum + c.ltv, 0);
  if (percent(topVipsLtv, totalLtv) > 50) {
    insights.push("Alta concentração em VIP; avalie programa de fidelidade.");
  }

  // 2. Clientes em risco (lastVisitDays > 90 e frequency caiu)
  const risco = clientes.filter(
    (c) => c.lastVisitDays > 90 && c.frequency < metrics.frequenciaMedia
  );
  if (risco.length > 0) {
    insights.push("Há clientes em risco; acione campanha de reativação.");
  }

  // 3. LTV médio abaixo do alvo
  const alvoLtv = metrics.ltvMedio * 1.2;
  if (metrics.ltvMedio < alvoLtv) {
    insights.push(
      "Oportunidade de elevar LTV via aumento de frequência/ticket."
    );
  }

  // 4. Frequência média baixa (< 1/mês)
  if (metrics.frequenciaMedia < 1) {
    insights.push("Considere campanhas para encurtar ciclo de recompra.");
  }

  // 5. Diversificação de segmentos
  const ativos = clientes.filter((c) => c.segmento === "ATIVOS");
  if (ativos.length > vips.length * 2) {
    insights.push("Grande base de ativos; explore upsell/cross-sell.");
  }

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="font-semibold text-lg mb-3">Insights</div>
      <ul className="list-disc pl-5 space-y-2">
        {insights.length === 0 ? (
          <li className="text-gray-500 text-sm">
            Nenhum insight relevante no momento.
          </li>
        ) : (
          insights.map((insight, i) => (
            <li key={i} className="text-gray-800 text-sm">
              <span className={INSIGHT_BADGE}>Insight</span>
              {insight}
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default InsightsPanel;
