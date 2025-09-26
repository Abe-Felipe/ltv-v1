"use client";

import { useMemo, useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useUiStore } from "../src/state/useUiStore";
import { MetricsSettingsModal } from "@/src/components/MetricsSettingsModal";
import {
  TooltipProvider,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { LucideIcon } from "lucide-react";
import {
  Search,
  Download,
  Award,
  AlertTriangle,
  TrendingUp,
  Users,
  HelpCircle,
  Lightbulb,
  Info,
  Settings,
} from "lucide-react";

type HealthStatus = "Frequente" | "Em atenção" | "Crítico";
type HealthFilter = "todos" | "saudaveis" | "atencao" | "criticos";

type Customer = {
  id: string;
  name: string;
  health: HealthStatus;
  status: "VIP" | "ATIVOS" | "ESPORADICOS" | "EM_ATENCAO";
  totalSpent: number;
  grossProfit: number;
  avgSpend: number;
  recency: number;
  frequency: number;
  ltvEstimate: number;
};

type SegmentId = Customer["status"];

const customers: Customer[] = [
  {
    id: "vip-01",
    name: "Júlia Farias (Tutora da Luna)",
    health: "Frequente",
    status: "VIP",
    totalSpent: 1800,
    grossProfit: 1250,
    avgSpend: 150,
    recency: 15,
    frequency: 12,
    ltvEstimate: 5200,
  },
  {
    id: "vip-02",
    name: "Pedro Rocha (Tutor da Costela)",
    health: "Frequente",
    status: "VIP",
    totalSpent: 3100,
    grossProfit: 2170,
    avgSpend: 206,
    recency: 18,
    frequency: 15,
    ltvEstimate: 6800,
  },
  {
    id: "em-atencao-01",
    name: "Ricardo Mendes (Tutor do Thor)",
    health: "Em atenção",
    status: "EM_ATENCAO",
    totalSpent: 2500,
    grossProfit: 1800,
    avgSpend: 250,
    recency: 85,
    frequency: 10,
    ltvEstimate: 4500,
  },
  {
    id: "ativo-01",
    name: "Mariana Costa (Tutora do Fred)",
    health: "Frequente",
    status: "ATIVOS",
    totalSpent: 450,
    grossProfit: 150,
    avgSpend: 45,
    recency: 12,
    frequency: 10,
    ltvEstimate: 2800,
  },
  {
    id: "ativo-02",
    name: "Felipe Barros (Tutor do Zeca)",
    health: "Em atenção",
    status: "ATIVOS",
    totalSpent: 200,
    grossProfit: -50,
    avgSpend: 40,
    recency: 70,
    frequency: 5,
    ltvEstimate: 900,
  },
  {
    id: "esporadico-01",
    name: "Lucas Santos (Tutor do Toddy)",
    health: "Crítico",
    status: "ESPORADICOS",
    totalSpent: 150,
    grossProfit: 80,
    avgSpend: 150,
    recency: 250,
    frequency: 1,
    ltvEstimate: 100,
  },
];

type SegmentMeta = {
  id: SegmentId;
  title: string;
  concept: string;
  tooltip: string;
  borderColor: string;
  bgColor: string;
  selectedBgColor: string;
  icon: LucideIcon;
};

const segmentMeta: SegmentMeta[] = [
  {
    id: "VIP",
    title: "Clientes VIP",
    concept: "Alta fidelidade e ticket elevado. Merecem atenção premium.",
    tooltip: "Clientes que compram com frequência e investem muito.",
    borderColor: "border-green-500",
    bgColor: "bg-green-100",
    selectedBgColor: "bg-green-200",
    icon: Award,
  },
  {
    id: "ATIVOS",
    title: "Clientes Ativos",
    concept: "Engajamento estável. Continue presente no dia a dia.",
    tooltip: "Visitam com regularidade e mantêm ticket médio saudável.",
    borderColor: "border-blue-500",
    bgColor: "bg-blue-100",
    selectedBgColor: "bg-blue-200",
    icon: TrendingUp,
  },
  {
    id: "EM_ATENCAO",
    title: "Em atenção",
    concept: "Queda recente no engajamento. Monitore de perto.",
    tooltip: "Clientes que diminuíram a frequência ou ticket recentemente.",
    borderColor: "border-amber-500",
    bgColor: "bg-amber-100",
    selectedBgColor: "bg-amber-200",
    icon: AlertTriangle,
  },
  {
    id: "ESPORADICOS",
    title: "Esporádicos",
    concept: "Visitas irregulares. Reative com lembretes e ofertas.",
    tooltip: "Clientes que aparecem raramente, exigem nutrição constante.",
    borderColor: "border-slate-500",
    bgColor: "bg-slate-200",
    selectedBgColor: "bg-slate-300",
    icon: Users,
  },
];

const healthStyles: Record<HealthStatus, { badge: string; dot: string }> = {
  Frequente: {
    badge: "bg-green-100 text-green-800",
    dot: "bg-green-500",
  },
  "Em atenção": {
    badge: "bg-amber-100 text-amber-800",
    dot: "bg-amber-500",
  },
  Crítico: {
    badge: "bg-red-100 text-red-800",
    dot: "bg-red-500",
  },
};

export function getSegmentTitle(segmentId: SegmentId): string {
  switch (segmentId) {
    case "VIP":
      return "Clientes VIP";
    case "ATIVOS":
      return "Clientes Ativos";
    case "ESPORADICOS":
      return "Esporádicos";
    case "EM_ATENCAO":
      return "Em atenção";
    default:
      return "Clientes";
  }
}

export function getSegmentSummary(segmentId: SegmentId): string {
  switch (segmentId) {
    case "VIP":
      return "Alta frequência e alto ticket. Foque em retenção e upsell.";
    case "ATIVOS":
      return "Engajamento estável. Mantenha cadência e comunicações.";
    case "ESPORADICOS":
      return "Visitas irregulares. Ofereça pacotes e lembretes.";
    case "EM_ATENCAO":
      return "Queda recente no engajamento. Intervenha com ofertas.";
    default:
      return "Resumo indisponível para este segmento.";
  }
}

// Helper local restaurado para garantir formatação consistente nas métricas
export const formatCurrency = (
  value: number,
  locale = "pt-BR",
  currency = "BRL"
) =>
  new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(value ?? 0);

const getLoyaltyMedal = (visits: number): string => {
  if (visits >= 15) {
    return "Elite";
  }
  if (visits >= 10) {
    return "Ouro";
  }
  if (visits >= 6) {
    return "Prata";
  }
  if (visits > 0) {
    return "Bronze";
  }
  return "-";
};

const getPawPrints = (profit: number, maxProfit: number): string => {
  if (profit <= 0 || maxProfit <= 0) {
    return "";
  }

  const scale = Math.min(3, Math.max(1, Math.round((profit / maxProfit) * 3)));
  return "|".repeat(scale);
};

type SegmentMetrics = {
  count: number;
  totalGrossProfit: number;
  averageGrossProfit: number;
  averageSpend: number;
  averageVisits: number;
  averageRecency: number;
  totalLtv: number;
  averageLtv: number;
};

const summarizeSegment = (segmentId: SegmentId): SegmentMetrics => {
  const segmentClients = customers.filter(
    (client) => client.status === segmentId
  );

  if (segmentClients.length === 0) {
    return {
      count: 0,
      totalGrossProfit: 0,
      averageGrossProfit: 0,
      averageSpend: 0,
      averageVisits: 0,
      averageRecency: 0,
      totalLtv: 0,
      averageLtv: 0,
    };
  }

  const aggregate = segmentClients.reduce(
    (acc, client) => {
      acc.totalGrossProfit += client.grossProfit;
      acc.totalSpend += client.avgSpend;
      acc.totalVisits += client.frequency;
      acc.totalRecency += client.recency;
      acc.totalLtv += client.ltvEstimate;
      return acc;
    },
    {
      totalGrossProfit: 0,
      totalSpend: 0,
      totalVisits: 0,
      totalRecency: 0,
      totalLtv: 0,
    }
  );

  const count = segmentClients.length;

  return {
    count,
    totalGrossProfit: aggregate.totalGrossProfit,
    averageGrossProfit: aggregate.totalGrossProfit / count,
    averageSpend: aggregate.totalSpend / count,
    averageVisits: aggregate.totalVisits / count,
    averageRecency: aggregate.totalRecency / count,
    totalLtv: aggregate.totalLtv,
    averageLtv: aggregate.totalLtv / count,
  };
};

export default function SegmentDashboard() {
  const [selectedSegment, setSelectedSegment] = useState<
    Customer["status"] | null
  >(null);
  const [diagnosticSegment, setDiagnosticSegment] = useState<
    Customer["status"] | null
  >(null);
  const [searchTerm, setSearchTerm] = useState("");
  const { isSettingsOpen, openSettings, closeSettings } = useUiStore();
  const settingsButtonRef = useRef<HTMLButtonElement>(null);
  const [healthFilter, setHealthFilter] = useState<HealthFilter>("todos");

  const filteredClients = useMemo(() => {
    return customers.filter((client) => {
      const matchesSegment = selectedSegment
        ? client.status === selectedSegment
        : true;
      const matchesSearch = client.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesHealth =
        healthFilter === "todos" ||
        (healthFilter === "saudaveis" && client.health === "Frequente") ||
        (healthFilter === "atencao" && client.health === "Em atenção") ||
        (healthFilter === "criticos" && client.health === "Crítico");

      return matchesSegment && matchesSearch && matchesHealth;
    });
  }, [selectedSegment, searchTerm, healthFilter]);

  const maxProfit = useMemo(() => {
    if (filteredClients.length === 0) {
      return 0;
    }

    return Math.max(...filteredClients.map((client) => client.grossProfit));
  }, [filteredClients]);

  function handleSegmentCardClick(segmentId: Customer["status"]) {
    if (selectedSegment !== segmentId) {
      setSelectedSegment(segmentId);
      setDiagnosticSegment(null);
      return;
    }

    if (diagnosticSegment !== segmentId) {
      setDiagnosticSegment(segmentId);
      return;
    }

    setSelectedSegment(null);
    setDiagnosticSegment(null);
  }

  const currentMetrics = selectedSegment
    ? summarizeSegment(selectedSegment)
    : null;
  const currentTitle = selectedSegment
    ? getSegmentTitle(selectedSegment)
    : "Todos os clientes";
  const currentSummary = selectedSegment
    ? getSegmentSummary(selectedSegment)
    : "Selecione um segmento para explorar o diagnóstico.";

  return (
    <>
      <TooltipProvider>
        <div className="min-h-screen bg-slate-50 p-6">
          <div className="flex gap-6">
            <div className="flex-1">
              <div className="mb-6">
                <h1 className="mb-2 text-2xl font-bold">
                  Análise de Clientes (LTV)
                </h1>
                <div className="mb-4 flex items-center gap-2">
                  <p className="text-slate-600">
                    Explore o valor dos seus clientes ao longo do tempo.
                  </p>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="link"
                        className="flex items-center gap-1 p-0 text-blue-600 hover:text-blue-800"
                      >
                        O que é LTV? <Info className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>O que é LTV (Lifetime Value)?</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-3 text-sm">
                        <p>
                          <strong>LTV</strong> significa &ldquo;Valor do Cliente
                          ao Longo da Vida&rdquo;. É quanto dinheiro um cliente
                          já trouxe para sua clínica desde que começou a
                          comprar.
                        </p>
                        <p>
                          <strong>Exemplo:</strong> Se a Júlia já gastou R$
                          1.800 na sua clínica, o LTV dela é R$ 1.800.
                        </p>
                        <p>
                          <strong>Por que importa?</strong> Clientes com LTV
                          alto são os maiores aliados do seu faturamento. Foque
                          em retenção e experiências premium.
                        </p>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-xl font-semibold">{currentTitle}</h2>
                  <div className="flex gap-2">
                    <Button className="bg-[#16a34a] text-white hover:bg-[#15803d]">
                      <Download className="mr-2 h-4 w-4" />
                      EXPORTAR RELATÓRIO
                    </Button>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="outline"
                          className="border-blue-600 text-blue-600 hover:bg-blue-50"
                        >
                          <HelpCircle className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Tutorial de informações sobre a página</p>
                      </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          ref={settingsButtonRef}
                          variant="outline"
                          className="border-gray-600 text-gray-600 hover:bg-gray-50"
                          onClick={openSettings}
                        >
                          <Settings className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Configurar métricas e faixas</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </div>

                <Card className="mb-4">
                  <CardContent className="p-4">
                    <p className="text-sm text-slate-700">{currentSummary}</p>
                    {currentMetrics && (
                      <div className="mt-3 grid gap-3 text-xs text-slate-600 sm:grid-cols-2 lg:grid-cols-4">
                        <div>
                          <p className="text-base font-semibold text-slate-800">
                            {currentMetrics.count}
                          </p>
                          <span>Clientes no segmento</span>
                        </div>
                        <div>
                          <p className="text-base font-semibold text-slate-800">
                            {formatCurrency(currentMetrics.totalGrossProfit)}
                          </p>
                          <span>Lucro bruto acumulado</span>
                        </div>
                        <div>
                          <p className="text-base font-semibold text-slate-800">
                            {formatCurrency(currentMetrics.averageSpend)}
                          </p>
                          <span>Ticket médio por visita</span>
                        </div>
                        <div>
                          <p className="text-base font-semibold text-slate-800">
                            {formatCurrency(currentMetrics.averageLtv)}
                          </p>
                          <span>LTV médio do segmento</span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <div className="mb-4 flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
                      placeholder="Buscar cliente pelo nome"
                      className="pl-9"
                    />
                  </div>
                  <Button variant="outline" onClick={() => setSearchTerm("")}>
                    Limpar
                  </Button>
                </div>

                <ToggleGroup
                  type="single"
                  value={healthFilter}
                  onValueChange={(value) =>
                    setHealthFilter((value as HealthFilter) ?? "todos")
                  }
                  className="mb-6"
                >
                  <ToggleGroupItem
                    value="todos"
                    className="data-[state=on]:bg-slate-200"
                  >
                    Todos
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    value="saudaveis"
                    className="data-[state=on]:bg-green-200"
                  >
                    Saudáveis
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    value="atencao"
                    className="data-[state=on]:bg-amber-200"
                  >
                    Em atenção
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    value="criticos"
                    className="data-[state=on]:bg-red-200"
                  >
                    Críticos
                  </ToggleGroupItem>
                </ToggleGroup>

                <Card>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader className="bg-slate-100">
                        <TableRow>
                          <TableHead className="text-left font-bold text-slate-600">
                            Status
                          </TableHead>
                          <TableHead className="font-bold text-slate-600">
                            Cliente
                          </TableHead>
                          <TableHead className="text-center font-bold text-slate-600">
                            Fidelidade
                          </TableHead>
                          <TableHead className="text-center font-bold text-slate-600">
                            Visitas
                          </TableHead>
                          <TableHead className="text-right font-bold text-slate-600">
                            Lucro
                          </TableHead>
                          <TableHead className="text-right font-bold text-slate-600">
                            LTV estimado
                          </TableHead>
                          <TableHead className="text-right font-bold text-slate-600">
                            Total gasto
                          </TableHead>
                          <TableHead className="text-right font-bold text-slate-600">
                            Ticket médio
                          </TableHead>
                          <TableHead className="text-right font-bold text-slate-600">
                            Última visita
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredClients.map((client) => {
                          const healthStyle = healthStyles[client.health];
                          return (
                            <TableRow
                              key={client.id}
                              className="border-b hover:bg-slate-50"
                            >
                              <TableCell className="py-2 text-sm">
                                <div
                                  className={`inline-flex items-center gap-2 rounded px-2 py-1 text-xs font-medium ${healthStyle.badge}`}
                                >
                                  <span
                                    className={`h-2 w-2 rounded-full ${healthStyle.dot}`}
                                  />
                                  {client.health}
                                </div>
                              </TableCell>
                              <TableCell className="py-2 text-sm font-medium text-slate-800">
                                {client.name}
                              </TableCell>
                              <TableCell className="py-2 text-center text-sm font-semibold text-slate-600">
                                {getLoyaltyMedal(client.frequency)}
                              </TableCell>
                              <TableCell className="py-2 text-center text-sm font-semibold text-slate-600">
                                {client.frequency}
                              </TableCell>
                              <TableCell
                                className={`py-2 text-right text-sm ${
                                  client.grossProfit < 0
                                    ? "text-red-500 font-semibold"
                                    : "text-slate-700"
                                }`}
                              >
                                <div className="flex items-center justify-end gap-2">
                                  {client.grossProfit > 0 && (
                                    <span className="text-xs">
                                      {getPawPrints(
                                        client.grossProfit,
                                        maxProfit
                                      )}
                                    </span>
                                  )}
                                  <span className="font-mono">
                                    {formatCurrency(client.grossProfit)}
                                  </span>
                                </div>
                              </TableCell>
                              <TableCell className="py-2 text-right font-mono text-sm font-semibold text-blue-600">
                                {formatCurrency(client.ltvEstimate)}
                              </TableCell>
                              <TableCell className="py-2 text-right font-mono text-sm">
                                {formatCurrency(client.totalSpent)}
                              </TableCell>
                              <TableCell className="py-2 text-right font-mono text-sm">
                                {formatCurrency(client.avgSpend)}
                              </TableCell>
                              <TableCell
                                className={`py-2 text-right text-sm ${
                                  client.recency > 90
                                    ? "text-amber-600 font-semibold"
                                    : "text-slate-700"
                                }`}
                              >
                                {client.recency} dias
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="w-96">
              <div className="flex flex-col gap-4">
                {segmentMeta.map((segment) => {
                  const IconComponent = segment.icon;
                  const metrics = summarizeSegment(segment.id);
                  const isSelected = selectedSegment === segment.id;
                  const isDiagnosticOpen = diagnosticSegment === segment.id;
                  const segmentTitle = getSegmentTitle(segment.id);
                  const segmentSummary = getSegmentSummary(segment.id);

                  return (
                    <Card
                      key={segment.id}
                      className={`cursor-pointer border border-l-4 ${
                        segment.borderColor
                      } shadow-sm ${
                        isSelected ? segment.selectedBgColor : segment.bgColor
                      } ${isSelected ? "shadow-md" : ""}`}
                      onClick={() => handleSegmentCardClick(segment.id)}
                      aria-expanded={isDiagnosticOpen}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex flex-1 items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/60">
                              <IconComponent className="h-4 w-4 text-slate-600" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="mb-1 flex items-center gap-2">
                                <h3 className="font-medium">{segment.title}</h3>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <Info className="h-3 w-3 text-slate-400" />
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <p className="text-sm">{segment.tooltip}</p>
                                  </TooltipContent>
                                </Tooltip>
                              </div>
                              <p className="text-xs text-slate-600 leading-tight">
                                {segment.concept}
                              </p>
                            </div>
                          </div>
                          <span className="text-2xl font-extrabold text-slate-700">
                            {metrics.count}
                          </span>
                        </div>

                        {isSelected && (
                          <div
                            className={`mt-3 overflow-hidden rounded-md border border-yellow-200 bg-yellow-50 p-3 transition-all duration-300 ${
                              isDiagnosticOpen ? "max-h-80" : "max-h-16"
                            }`}
                          >
                            <div className="flex items-center text-sm font-semibold text-yellow-900">
                              <Lightbulb className="mr-2 h-4 w-4" />
                              {segmentTitle}
                            </div>

                            <div
                              className={`text-xs text-yellow-900 transition-all duration-300 ${
                                isDiagnosticOpen
                                  ? "mt-2 opacity-100"
                                  : "mt-0 opacity-0"
                              }`}
                            >
                              <p className="mb-2">{segmentSummary}</p>
                              <ul className="space-y-1">
                                <li>
                                  LTV médio:{" "}
                                  {formatCurrency(metrics.averageLtv)}
                                </li>
                                <li>
                                  Lucro bruto médio:{" "}
                                  {formatCurrency(metrics.averageGrossProfit)}
                                </li>
                                <li>
                                  Ticket médio:{" "}
                                  {formatCurrency(metrics.averageSpend)}
                                </li>
                                <li>
                                  Recência média:{" "}
                                  {Math.round(metrics.averageRecency)} dias
                                </li>
                              </ul>
                            </div>

                            {!isDiagnosticOpen && (
                              <div className="mt-1 text-[11px] font-medium text-yellow-700">
                                Clique novamente para ver o diagnóstico
                              </div>
                            )}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </TooltipProvider>
      <MetricsSettingsModal
        isOpen={isSettingsOpen}
        onClose={closeSettings}
        onClosed={() => settingsButtonRef.current?.focus()}
      />
    </>
  );
}
