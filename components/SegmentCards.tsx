import React from "react";

const SEGMENTS = [
  {
    key: "VIP",
    label: "VIP",
    bg: "bg-yellow-50",
    border: "border-yellow-300",
    ring: "ring-yellow-400",
    text: "text-yellow-800",
  },
  {
    key: "ATIVOS",
    label: "Ativos",
    bg: "bg-green-50",
    border: "border-green-300",
    ring: "ring-green-400",
    text: "text-green-800",
  },
  {
    key: "ATENCAO",
    label: "Atenção",
    bg: "bg-orange-50",
    border: "border-orange-300",
    ring: "ring-orange-400",
    text: "text-orange-800",
  },
  {
    key: "ESPORADICOS",
    label: "Esporádicos",
    bg: "bg-gray-50",
    border: "border-gray-300",
    ring: "ring-gray-400",
    text: "text-gray-800",
  },
] as const;

type SegmentKey = "VIP" | "ATIVOS" | "ATENCAO" | "ESPORADICOS";

type Props = {
  resumo: Record<SegmentKey, { count: number; ltvMedio: number }>;
  onSelect: (seg: SegmentKey | null) => void;
  selected: SegmentKey | null;
};

const SegmentCards: React.FC<Props> = ({ resumo, onSelect, selected }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {SEGMENTS.map((seg) => {
        const isSelected = selected === seg.key;
        return (
          <button
            key={seg.key}
            type="button"
            className={`w-full text-left rounded-xl shadow p-4 border transition focus:outline-none ${
              seg.bg
            } ${seg.text} ${seg.border} ${
              isSelected ? `border-2 ring-2 ${seg.ring}` : "border"
            } hover:ring-2 hover:border-2 hover:ring-gray-300 focus:ring-2 focus:ring-offset-2 focus:ring-gray-400`}
            aria-pressed={isSelected}
            tabIndex={0}
            onClick={() =>
              onSelect(isSelected ? null : (seg.key as SegmentKey))
            }
          >
            <div className="text-sm font-semibold mb-1">{seg.label}</div>
            <div className="text-2xl font-bold">{resumo[seg.key].count}</div>
            <div className="text-xs mt-2 text-gray-500">LTV médio</div>
            <div className="text-lg font-medium">
              {resumo[seg.key].ltvMedio.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
                maximumFractionDigits: 0,
              })}
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default SegmentCards;
