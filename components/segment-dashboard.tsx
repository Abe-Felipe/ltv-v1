"use client"

import { useState, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { TooltipProvider, Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Search, Download, Award, AlertTriangle, TrendingUp, Users, HelpCircle, Info } from "lucide-react"

type Customer = {
  name: string
  health: "Frequente" | "Em Atenção" | "Crítico"
  status: "Clientes VIP" | "VIPs Inativos" | "Promissores" | "Esporádicos"
  totalSpent: number
  grossProfit: number
  avgSpend: number
  recency: number
  frequency: number
  ltvEstimate: number
}

const customers: Customer[] = [
  {
    name: "Júlia Farias (Tutor da Luna)",
    health: "Frequente",
    status: "Clientes VIP",
    totalSpent: 1800,
    grossProfit: 1250,
    avgSpend: 150,
    recency: 15,
    frequency: 12,
    ltvEstimate: 5200,
  },
  {
    name: "Pedro Rocha (Tutor da Costela)",
    health: "Frequente",
    status: "Clientes VIP",
    totalSpent: 3100,
    grossProfit: 2170,
    avgSpend: 206,
    recency: 18,
    frequency: 15,
    ltvEstimate: 6800,
  },
  {
    name: "Ricardo Mendes (Tutor do Thor)",
    health: "Em Atenção",
    status: "Clientes VIP",
    totalSpent: 2500,
    grossProfit: 1800,
    avgSpend: 250,
    recency: 85,
    frequency: 10,
    ltvEstimate: 4500,
  },
  {
    name: "Bruno Almeida (Tutor da Bela)",
    health: "Crítico",
    status: "VIPs Inativos",
    totalSpent: 3000,
    grossProfit: 2100,
    avgSpend: 375,
    recency: 190,
    frequency: 8,
    ltvEstimate: 1500,
  },
  {
    name: "Mariana Costa (Tutora do Fred)",
    health: "Frequente",
    status: "Promissores",
    totalSpent: 450,
    grossProfit: 150,
    avgSpend: 45,
    recency: 12,
    frequency: 10,
    ltvEstimate: 2800,
  },
  {
    name: "Carla Dias (Tutora da Nina)",
    health: "Crítico",
    status: "VIPs Inativos",
    totalSpent: 2200,
    grossProfit: 1500,
    avgSpend: 366,
    recency: 310,
    frequency: 6,
    ltvEstimate: 500,
  },
  {
    name: "Felipe Barros (Tutor do Zeca)",
    health: "Em Atenção",
    status: "Promissores",
    totalSpent: 200,
    grossProfit: -50,
    avgSpend: 40,
    recency: 70,
    frequency: 5,
    ltvEstimate: 900,
  },
  {
    name: "Lucas Santos (Tutor do Toddy)",
    health: "Crítico",
    status: "Esporádicos",
    totalSpent: 150,
    grossProfit: 80,
    avgSpend: 150,
    recency: 250,
    frequency: 1,
    ltvEstimate: 100,
  },
]

const segments = [
  {
    id: "Clientes VIP",
    title: "Clientes VIP",
    concept: "A base do seu faturamento. São os que mais gastam e voltam sempre. Mantenha-os felizes!",
    tooltip: "Como definimos? Clientes que gastam bastante E visitam com frequência.",
    borderColor: "border-green-500",
    bgColor: "bg-green-100",
    selectedBgColor: "bg-green-200",
    icon: Award,
    count: customers.filter((c) => c.status === "Clientes VIP").length,
  },
  {
    id: "VIPs Inativos",
    title: "VIPs Inativos",
    concept: "Clientes valiosos que pararam de vir. Ação urgente para reconquistá-los!",
    tooltip: "Como definimos? Clientes que gastavam bastante, mas que pararam de vir.",
    borderColor: "border-amber-500",
    bgColor: "bg-amber-100",
    selectedBgColor: "bg-amber-200",
    icon: AlertTriangle,
    count: customers.filter((c) => c.status === "VIPs Inativos").length,
  },
  {
    id: "Promissores",
    title: "Promissores",
    concept: "Têm potencial para gastar mais. Invista neles com promoções e cuidado especial.",
    tooltip: "Como definimos? Clientes que vêm com frequência, mas ainda gastam pouco.",
    borderColor: "border-blue-500",
    bgColor: "bg-blue-100",
    selectedBgColor: "bg-blue-200",
    icon: TrendingUp,
    count: customers.filter((c) => c.status === "Promissores").length,
  },
  {
    id: "Esporádicos",
    title: "Esporádicos",
    concept: "Vêm pouco e gastam pouco. Foque nos outros grupos primeiro.",
    tooltip: "Como definimos? Clientes que gastam pouco E aparecem raramente.",
    borderColor: "border-slate-500",
    bgColor: "bg-slate-200",
    selectedBgColor: "bg-slate-300",
    icon: Users,
    count: customers.filter((c) => c.status === "Esporádicos").length,
  },
]

export default function SegmentDashboard() {
  const [selectedSegment, setSelectedSegment] = useState<string>("Clientes VIP")
  const [searchTerm, setSearchTerm] = useState("")
  const [healthFilter, setHealthFilter] = useState<string>("todos")

  const filteredClients = useMemo(() => {
    return customers.filter((client) => {
      const matchesSegment = client.status === selectedSegment
      const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesHealth =
        healthFilter === "todos" ||
        (healthFilter === "saudaveis" && client.health === "Frequente") ||
        (healthFilter === "atencao" && client.health === "Em Atenção") ||
        (healthFilter === "criticos" && client.health === "Crítico")
      return matchesSegment && matchesSearch && matchesHealth
    })
  }, [selectedSegment, searchTerm, healthFilter])

  const getLoyaltyMedal = (frequency: number) => {
    if (frequency >= 51) return "💎" // Diamante
    if (frequency >= 26) return "🥇" // Ouro
    if (frequency >= 11) return "🥈" // Prata
    return "🥉" // Bronze
  }

  const getPawPrints = (profit: number, maxProfit: number) => {
    const ratio = Math.max(0, profit) / maxProfit
    const pawCount = Math.max(1, Math.ceil(ratio * 5))
    return "🐾".repeat(pawCount)
  }

  const getSegmentSummary = () => {
    const segmentClients = customers.filter((c) => c.status === selectedSegment)
    const avgProfit = segmentClients.reduce((sum, c) => sum + c.grossProfit, 0) / segmentClients.length
    const avgSpend = segmentClients.reduce((sum, c) => sum + c.avgSpend, 0) / segmentClients.length

    const summaries = {
      "Clientes VIP": `Você tem ${segmentClients.length} clientes neste grupo! Em média, eles já geraram ${formatCurrency(avgProfit)} de lucro para a loja e gastam ${formatCurrency(avgSpend)} por visita. Eles são a base do seu negócio!`,
      "VIPs Inativos": `Você tem ${segmentClients.length} clientes valiosos que sumiram! Eles já trouxeram muito lucro, mas precisam de atenção urgente para voltarem.`,
      Promissores: `Você tem ${segmentClients.length} clientes com potencial! Com o cuidado certo, eles podem se tornar seus próximos VIPs.`,
      Esporádicos: `Você tem ${segmentClients.length} clientes ocasionais. Foque primeiro nos outros grupos para maximizar seus resultados.`,
    }

    return summaries[selectedSegment as keyof typeof summaries]
  }

  const getSegmentTitle = () => {
    const titles = {
      "Clientes VIP": "💡 Diagnóstico dos seus Clientes VIP:",
      "VIPs Inativos": "💡 Diagnóstico dos seus VIPs Inativos:",
      Promissores: "💡 Diagnóstico dos seus Promissores:",
      Esporádicos: "💡 Diagnóstico dos seus Esporádicos:",
    }
    return titles[selectedSegment as keyof typeof titles]
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value)
  }

  const maxProfit = Math.max(...filteredClients.map((c) => c.grossProfit))

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-slate-50 p-6">
        <div className="flex gap-6">
          <div className="flex-1">
            <div className="mb-6">
              <h1 className="text-2xl font-bold mb-2">Análise de Clientes (LTV)</h1>
              <div className="flex items-center gap-2 mb-4">
                <p className="text-slate-600">Explore o valor dos seus clientes ao longo do tempo.</p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="link"
                      className="text-blue-600 hover:text-blue-800 p-0 h-auto flex items-center gap-1"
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
                        <strong>LTV</strong> significa "Valor do Cliente ao Longo da Vida". É quanto dinheiro um cliente
                        trouxe para sua clínica desde que começou a vir.
                      </p>
                      <p>
                        <strong>Por exemplo:</strong> Se a Júlia já gastou R$ 1.800 na sua clínica em consultas, vacinas
                        e produtos, o LTV dela é R$ 1.800.
                      </p>
                      <p>
                        <strong>Por que é importante?</strong> Clientes com LTV alto são seus "tesouros". Eles confiam
                        em você e investem na saúde dos pets. Cuide bem deles!
                      </p>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Exibindo {selectedSegment}</h2>
                <div className="flex gap-2">
                  <Button className="bg-[#16a34a] hover:bg-[#15803d] text-white">
                    <Download className="h-4 w-4 mr-2" />
                    EXPORTAR RELATÓRIO
                  </Button>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="outline"
                        className="text-blue-600 border-blue-600 hover:bg-blue-50 bg-transparent"
                      >
                        <HelpCircle className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Tutorial de informações sobre a página</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              </div>

              <div className="bg-white rounded-lg p-3 border mb-6">
                <ToggleGroup
                  type="single"
                  value={healthFilter}
                  onValueChange={setHealthFilter}
                  className="justify-start gap-1"
                >
                  <ToggleGroupItem
                    value="todos"
                    className="data-[state=on]:bg-slate-100 data-[state=on]:text-black border-0 px-4 py-2"
                  >
                    Todos
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    value="saudaveis"
                    className="data-[state=on]:bg-green-100 data-[state=on]:text-black border-0 px-4 py-2"
                  >
                    🟢 Frequentes
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    value="atencao"
                    className="data-[state=on]:bg-amber-100 data-[state=on]:text-black border-0 px-4 py-2"
                  >
                    🟡 Em Atenção
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    value="criticos"
                    className="data-[state=on]:bg-red-100 data-[state=on]:text-black border-0 px-4 py-2"
                  >
                    🔴 Críticos
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>
            </div>

            <div className="mb-4">
              <div className="relative w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar cliente..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-700 hover:bg-slate-700 sticky top-0 z-10">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <TableHead className="font-bold cursor-help text-white bg-slate-700">Status</TableHead>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>
                            🟢 = Cliente frequente (vem regularmente)
                            <br />🟡 = Precisa de atenção (sumiu um pouco)
                            <br />🔴 = Situação crítica (não vem há muito tempo)
                          </p>
                        </TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <TableHead className="font-bold cursor-help text-white bg-slate-700">
                            Nome do Cliente
                          </TableHead>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Nome do tutor e do pet</p>
                        </TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <TableHead className="text-center font-bold cursor-help text-white bg-slate-700">
                            Nível de Lealdade
                          </TableHead>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>
                            🥉 Bronze (0-10 visitas/ano)
                            <br />🥈 Prata (11-25 visitas/ano)
                            <br />🥇 Ouro (26-50 visitas/ano)
                            <br />💎 Diamante (51+ visitas/ano)
                          </p>
                        </TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <TableHead className="text-center font-bold cursor-help text-white bg-slate-700">
                            Visitas/Ano
                          </TableHead>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Número exato de visitas por ano que determina o nível de lealdade</p>
                        </TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <TableHead className="text-right font-bold cursor-help text-white bg-slate-700">
                            Lucro Gerado
                          </TableHead>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>
                            O valor que realmente ficou para o seu negócio. As patinhas mostram o nível comparativo de
                            lucro.
                          </p>
                        </TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <TableHead className="text-right font-bold cursor-help text-white bg-slate-700">
                            Potencial de Lucro (LTV)
                          </TableHead>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs">
                          <p className="font-semibold mb-2">Lifetime Value (LTV)</p>
                          <p className="text-sm mb-2">
                            É uma estimativa de quanto este cliente pode gerar de lucro para sua loja nos próximos anos,
                            baseado no histórico dele.
                          </p>
                          <p className="text-sm">
                            <strong>Exemplo:</strong> Se a Júlia tem LTV de R$ 5.200, significa que ela pode trazer esse
                            valor em lucro futuro se continuar frequentando sua loja.
                          </p>
                        </TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <TableHead className="text-right font-bold cursor-help text-white bg-slate-700">
                            Total em Compras
                          </TableHead>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>A soma de tudo que este cliente já comprou na sua loja.</p>
                        </TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <TableHead className="text-right font-bold cursor-help text-white bg-slate-700">
                            Gasto Médio por Visita
                          </TableHead>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Em média, quanto este cliente gasta a cada vez que vem aqui.</p>
                        </TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <TableHead className="text-right font-bold cursor-help text-white bg-slate-700">
                            Última Visita
                          </TableHead>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Há quantos dias foi a última compra.</p>
                        </TooltipContent>
                      </Tooltip>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredClients.map((client, index) => (
                      <TableRow key={index} className="border-b hover:bg-slate-50">
                        <TableCell className="py-2 text-sm">
                          <div
                            className={`inline-flex items-center gap-2 px-2 py-1 rounded text-xs font-medium ${
                              client.health === "Frequente"
                                ? "bg-green-100 text-green-800"
                                : client.health === "Em Atenção"
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-red-100 text-red-800"
                            }`}
                          >
                            <span
                              className={`w-2 h-2 rounded-full ${
                                client.health === "Frequente"
                                  ? "bg-green-500"
                                  : client.health === "Em Atenção"
                                    ? "bg-amber-500"
                                    : "bg-red-500"
                              }`}
                            ></span>
                            {client.health}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium py-2 text-sm">{client.name}</TableCell>
                        <TableCell className="text-center py-2 text-lg">{getLoyaltyMedal(client.frequency)}</TableCell>
                        <TableCell className="text-center py-2 text-sm font-semibold text-slate-600">
                          {client.frequency}
                        </TableCell>
                        <TableCell
                          className={`text-right py-2 text-sm ${client.grossProfit < 0 ? "text-red-500 font-semibold" : ""}`}
                        >
                          <div className="flex items-center justify-end gap-2">
                            {client.grossProfit > 0 && (
                              <span className="text-xs">{getPawPrints(client.grossProfit, maxProfit)}</span>
                            )}
                            <span className="font-mono">{formatCurrency(client.grossProfit)}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right font-mono py-2 text-sm font-semibold text-blue-600">
                          {formatCurrency(client.ltvEstimate)}
                        </TableCell>
                        <TableCell className="text-right font-mono py-2 text-sm">
                          {formatCurrency(client.totalSpent)}
                        </TableCell>
                        <TableCell className="text-right font-mono py-2 text-sm">
                          {formatCurrency(client.avgSpend)}
                        </TableCell>
                        <TableCell
                          className={`text-right py-2 text-sm ${client.recency > 90 ? "text-amber-600 font-semibold" : ""}`}
                        >
                          {client.recency} dias
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          <div className="w-96">
            <div className="flex flex-col gap-4">
              <Card className="bg-yellow-50 border-yellow-200 h-45">
                <CardContent className="p-4 h-full">
                  <div className="flex items-start gap-3 h-full">
                    <div className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center flex-shrink-0 mt-1">
                      <Info className="h-4 w-4 text-yellow-600" />
                    </div>
                    <div className="flex-1 min-h-0 overflow-hidden">
                      <h3 className="font-medium text-yellow-800 mb-2 text-sm leading-tight">{getSegmentTitle()}</h3>
                      <p className="text-sm text-yellow-700 leading-relaxed break-words">{getSegmentSummary()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {segments.map((segment) => {
                const IconComponent = segment.icon
                const isSelected = selectedSegment === segment.id
                return (
                  <Card
                    key={segment.id}
                    className={`cursor-pointer border shadow-sm ${segment.borderColor} border-l-4 ${
                      isSelected ? segment.selectedBgColor : segment.bgColor
                    } ${isSelected ? "shadow-md" : ""}`}
                    onClick={() => setSelectedSegment(segment.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3 flex-1">
                          <div className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center flex-shrink-0">
                            <IconComponent className="h-4 w-4 text-slate-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-medium">{segment.title}</h3>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Info className="h-3 w-3 text-slate-400 cursor-help" />
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p className="text-sm">{segment.tooltip}</p>
                                </TooltipContent>
                              </Tooltip>
                            </div>
                            <p className="text-xs text-slate-600 leading-tight">{segment.concept}</p>
                          </div>
                        </div>
                        <div className="ml-3 flex-shrink-0">
                          <span className="text-2xl font-extrabold text-slate-700">{segment.count}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
}
