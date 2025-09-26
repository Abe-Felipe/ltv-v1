"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  ChevronDown,
  Award,
  TrendingUp,
  Users,
  AlertTriangle,
} from "lucide-react";
import { useMockData } from "../state/useMockData";
import { Sparkline } from "./Sparkline";
import { useMetricsSettings } from "../state/useMetricsSettings";
import { usePeriodStore } from "../state/usePeriodStore";
import { classificarSegmento, calcularLTV } from "../lib/metrics";

interface SegmentsSidebarProps {
  onApplyFilter?: (segment: string) => void;
}

const segmentMeta = {
  VIP: {
    title: "Clientes VIP",
    concept: "Alta fidelidade e ticket elevado. Merecem atenção premium.",
    borderColor: "border-green-500",
    bgColor: "bg-green-100",
    selectedBgColor: "bg-green-200",
    icon: Award,
  },
  Ativos: {
    title: "Clientes Ativos",
    concept: "Engajamento estável. Continue presente no dia a dia.",
    borderColor: "border-blue-500",
    bgColor: "bg-blue-100",
    selectedBgColor: "bg-blue-200",
    icon: TrendingUp,
  },
  EmAtencao: {
    title: "Em atenção",
    concept: "Queda recente no engajamento. Monitore de perto.",
    borderColor: "border-amber-500",
    bgColor: "bg-amber-100",
    selectedBgColor: "bg-amber-200",
    icon: AlertTriangle,
  },
  Esporadicos: {
    title: "Esporádicos",
    concept: "Visitas irregulares. Reative com lembretes e ofertas.",
    borderColor: "border-slate-500",
    bgColor: "bg-slate-200",
    selectedBgColor: "bg-slate-300",
    icon: Users,
  },
};

export const SegmentsSidebar = ({ onApplyFilter }: SegmentsSidebarProps) => {
  const { clientes } = useMockData();
  const { settings } = useMetricsSettings();
  const { windowDays } = usePeriodStore();
  const [panelOpen, setPanelOpen] = useState(true);

  const segmentCounts = clientes.reduce((acc, cliente) => {
    const segment = classificarSegmento(cliente);
    acc[segment] = (acc[segment] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const totalClientes = clientes.length;

  const handleCardClick = (segment: string) => {
    if (onApplyFilter) onApplyFilter(segment);
  };

  return (
    <div
      className={`flex flex-col h-full transition-all duration-300 ${
        panelOpen ? "w-72" : "w-14"
      } bg-white border-r shadow-sm`}
    >
      <button
        className="flex items-center justify-center h-10 w-full border-b hover:bg-slate-100 transition"
        onClick={() => setPanelOpen((open) => !open)}
        aria-label={panelOpen ? "Fechar painel" : "Abrir painel"}
      >
        <ChevronDown
          className={`h-5 w-5 transition-transform ${
            panelOpen ? "" : "-rotate-90"
          }`}
        />
      </button>
      <div className="flex-1 overflow-y-auto py-2">
        {panelOpen ? (
          <div className="space-y-4">
            {Object.entries(segmentMeta).map(([segmentKey, meta]) => {
              const count = segmentCounts[segmentKey] || 0;
              const percentage = totalClientes
                ? ((count / totalClientes) * 100).toFixed(1)
                : "0";
              const Icon = meta.icon;
              // Mock trend (simular variação)
              const trend =
                Math.random() > 0.5
                  ? Math.floor(Math.random() * 10) + 1
                  : -(Math.floor(Math.random() * 10) + 1);
              // Top 3 clientes do segmento ordenados por LTV
              const segmentClientes = clientes
                .filter((c) => classificarSegmento(c) === segmentKey)
                .map((c) => ({
                  ...c,
                  ltv: calcularLTV(c, settings, windowDays),
                }))
                .sort((a, b) => b.ltv - a.ltv)
                .slice(0, 3);
              // Mock LTV evolution data (12 months)
              const ltvData = Array.from({ length: 12 }, (_, i) => ({
                value:
                  500 + Math.round(Math.sin(i / 2) * 80 + Math.random() * 40),
              }));
              return (
                <Card
                  key={segmentKey}
                  className={`${meta.borderColor} ${meta.bgColor} cursor-pointer hover:shadow-md transition-shadow`}
                  onClick={() => handleCardClick(segmentKey)}
                >
                  <CardHeader className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    <div className="flex-1">
                      <div className="font-bold text-sm">{meta.title}</div>
                      <div className="text-xs text-gray-700">
                        {meta.concept}
                      </div>
                    </div>
                    <span className="text-lg font-bold">{count}</span>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-1 text-xs mb-2">
                      <span>Trend:</span>
                      <Badge variant={trend > 0 ? "default" : "destructive"}>
                        {trend > 0 ? "+" : ""}
                        {trend}%
                      </Badge>
                      <span>vs período anterior</span>
                    </div>
                    <div className="mb-2">
                      <Sparkline data={ltvData} color="#2563eb" />
                      <div className="text-[10px] text-gray-500 text-right">
                        LTV médio (12 meses)
                      </div>
                    </div>
                    {segmentClientes.length > 0 && (
                      <div className="mt-2">
                        <div className="text-xs font-medium mb-1">
                          Top clientes por LTV:
                        </div>
                        <ul className="text-xs space-y-1">
                          {segmentClientes.map((c) => (
                            <li key={c.id} className="truncate">
                              {c.nomeTutor} ({c.nomePet}) - R${" "}
                              {c.ltv.toFixed(2)}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 mt-4">
            {Object.entries(segmentMeta).map(([segmentKey, meta]) => {
              const Icon = meta.icon;
              return (
                <button
                  key={segmentKey}
                  className="flex flex-col items-center justify-center text-gray-500 hover:text-gray-900 focus:outline-none"
                  onClick={() => handleCardClick(segmentKey)}
                  title={meta.title}
                >
                  <Icon className="h-6 w-6 mb-1" />
                  <span className="sr-only">{meta.title}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
