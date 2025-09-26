"use client";

import { Card, CardContent } from "@/components/ui/card";
import { KpiHelpPopover } from "./KpiHelpPopover";
import { Badge } from "@/components/ui/badge";
import { useMockData } from "../state/useMockData";
import { useMetricsSettings } from "../state/useMetricsSettings";
import { usePeriodStore } from "../state/usePeriodStore";
import { calcularLTV } from "../lib/metrics";

export const KpiCards = () => {
  const { clientes } = useMockData();
  const { settings } = useMetricsSettings();
  const { windowDays } = usePeriodStore();

  const totalLtv = clientes.reduce(
    (acc, c) => acc + calcularLTV(c, settings, windowDays),
    0
  );
  const avgLtv = clientes.length ? totalLtv / clientes.length : 0;

  const ltvCacRatio = settings.cac ? avgLtv / settings.cac : 0;

  // Mock trend
  const ltvTrend =
    Math.random() > 0.5
      ? Math.floor(Math.random() * 15) + 5
      : -(Math.floor(Math.random() * 15) + 5);
  const cacTrend =
    Math.random() > 0.5
      ? Math.floor(Math.random() * 10) + 1
      : -(Math.floor(Math.random() * 10) + 1);

  const getGaugeColor = (ratio: number) => {
    if (ratio < 1) return "text-red-500";
    if (ratio <= 3) return "text-yellow-500";
    return "text-green-500";
  };

  const getGaugeBg = (ratio: number) => {
    if (ratio < 1) return "bg-red-100";
    if (ratio <= 3) return "bg-yellow-100";
    return "bg-green-100";
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card>
        <CardContent className="p-4">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-1">
                <p className="text-sm text-gray-600">LTV Médio</p>
                <KpiHelpPopover>
                  <b>Fórmula:</b> LTV = Ticket Médio × Frequência × Vida Útil
                  <br />
                  <span className="text-xs text-gray-500">
                    Exemplo: 200 × 6 × 3 = 3.600
                  </span>
                </KpiHelpPopover>
              </div>
              <p className="text-2xl font-bold">R$ {avgLtv.toFixed(2)}</p>
              <div className="flex items-center gap-1 mt-1">
                <Badge
                  variant={ltvTrend > 0 ? "default" : "destructive"}
                  className="text-xs"
                >
                  {ltvTrend > 0 ? "+" : ""}
                  {ltvTrend}%
                </Badge>
                <span className="text-xs text-gray-500">vs mês anterior</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-1">
                <p className="text-sm text-gray-600">CAC</p>
                <KpiHelpPopover>
                  <b>Fórmula:</b> CAC = Total Investido em Aquisição / Nº de
                  Clientes
                  <br />
                  <span className="text-xs text-gray-500">
                    Exemplo: 1.000 / 10 = 100
                  </span>
                </KpiHelpPopover>
              </div>
              <p className="text-2xl font-bold">R$ {settings.cac.toFixed(2)}</p>
              <div className="flex items-center gap-1 mt-1">
                <Badge
                  variant={cacTrend > 0 ? "default" : "destructive"}
                  className="text-xs"
                >
                  {cacTrend > 0 ? "+" : ""}
                  {cacTrend}%
                </Badge>
                <span className="text-xs text-gray-500">vs mês anterior</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className={`p-4 ${getGaugeBg(ltvCacRatio)}`}>
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-1">
                <p className="text-sm text-gray-600">LTV:CAC</p>
                <KpiHelpPopover>
                  <b>Fórmula:</b> LTV:CAC = LTV Médio / CAC
                  <br />
                  <span className="text-xs text-gray-500">
                    Exemplo: 3.600 / 100 = 36
                  </span>
                </KpiHelpPopover>
              </div>
              <p className={`text-2xl font-bold ${getGaugeColor(ltvCacRatio)}`}>
                {ltvCacRatio.toFixed(2)}
              </p>
              <div className="mt-2">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      ltvCacRatio < 1
                        ? "bg-red-500"
                        : ltvCacRatio <= 3
                        ? "bg-yellow-500"
                        : "bg-green-500"
                    }`}
                    style={{ width: `${Math.min(ltvCacRatio * 25, 100)}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>0</span>
                  <span>1</span>
                  <span>3</span>
                  <span>4+</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
