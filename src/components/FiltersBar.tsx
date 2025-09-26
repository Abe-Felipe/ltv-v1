"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";
import { useMetricsSettings } from "../state/useMetricsSettings";
import { usePeriodStore, type PeriodType } from "../state/usePeriodStore";
import { useLastVisitFilter } from "../state/useLastVisitFilter";

export const FiltersBar = () => {
  const { settings } = useMetricsSettings();
  const { activePeriod, setActivePeriod } = usePeriodStore();
  const [visitPeriodFilter, setVisitPeriodFilter] = useState<string>("");
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { lastVisitFilter, setLastVisitFilter } = useLastVisitFilter();

  const periodOptions = [
    { value: "custom", label: "Custom" },
    { value: "ano", label: "Ano" },
    { value: "trimestre", label: "Trimestre" },
    { value: "30d", label: "Últimos 30 dias" },
  ];

  const quickChips = [
    { label: "Ano", value: "ano" },
    { label: "Trim.", value: "trimestre" },
    { label: "30d", value: "30d" },
  ];

  return (
    <Collapsible
      open={!isCollapsed}
      onOpenChange={(open) => setIsCollapsed(!open)}
    >
      <CollapsibleTrigger asChild>
        <Button variant="ghost" className="w-full justify-between">
          Filtros
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              isCollapsed ? "rotate-180" : ""
            }`}
          />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="space-y-4">
        <div className="flex gap-4 items-center">
          <div>
            <label className="text-sm font-medium">Período</label>
            <Select
              value={activePeriod}
              onValueChange={(value) => setActivePeriod(value as PeriodType)}
            >
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {periodOptions.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-2">
            {quickChips.map((chip) => (
              <Badge
                key={chip.value}
                variant={activePeriod === chip.value ? "default" : "secondary"}
                className="cursor-pointer"
                onClick={() => setActivePeriod(chip.value as PeriodType)}
              >
                {chip.label}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <label className="text-sm font-medium">
            Filtro Período de Visita (dias)
          </label>
          <Select
            value={visitPeriodFilter}
            onValueChange={setVisitPeriodFilter}
          >
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Todos</SelectItem>
              {settings.visitPeriods.map((range) => (
                <SelectItem key={range.label} value={range.label}>
                  {range.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-sm font-medium">
            Período desde última visita
          </label>
          <Select
            value={lastVisitFilter}
            onValueChange={(v) => setLastVisitFilter(v as any)}
          >
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Todos</SelectItem>
              <SelectItem value="1-30">1-30 dias</SelectItem>
              <SelectItem value="31-60">31-60 dias</SelectItem>
              <SelectItem value="61-90">61-90 dias</SelectItem>
              <SelectItem value="90+">90+ dias</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};
