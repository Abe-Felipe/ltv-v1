export type StatusKey = "vip" | "vip_inativo" | "promissor" | "esporadico"

export type LtvCustomer = {
  id: string
  name: string
  status: StatusKey
  visits: number
  avgSpend: number
  grossProfit: number
  lastVisitDays: number
}

export type SegmentDetail = {
  title: string
  body: string
  tips?: string[]
}

export type SegmentInfo = {
  id: StatusKey
  title: string
  description: string
  accentClass: string
}

const statusOrder: StatusKey[] = ["vip", "vip_inativo", "promissor", "esporadico"]

const customers: LtvCustomer[] = [
  {
    id: "vip-01",
    name: "Julia Farias (Tutor da Luna)",
    status: "vip",
    visits: 12,
    avgSpend: 150,
    grossProfit: 1250,
    lastVisitDays: 15,
  },
  {
    id: "vip-02",
    name: "Pedro Rocha (Tutor da Costela)",
    status: "vip",
    visits: 15,
    avgSpend: 206,
    grossProfit: 2170,
    lastVisitDays: 18,
  },
  {
    id: "vip-03",
    name: "Ricardo Mendes (Tutor do Thor)",
    status: "vip",
    visits: 10,
    avgSpend: 250,
    grossProfit: 1800,
    lastVisitDays: 85,
  },
  {
    id: "vip_inativo-01",
    name: "Bruno Almeida (Tutor da Bela)",
    status: "vip_inativo",
    visits: 8,
    avgSpend: 375,
    grossProfit: 2100,
    lastVisitDays: 190,
  },
  {
    id: "promissor-01",
    name: "Mariana Costa (Tutora do Fred)",
    status: "promissor",
    visits: 10,
    avgSpend: 45,
    grossProfit: 150,
    lastVisitDays: 12,
  },
  {
    id: "vip_inativo-02",
    name: "Carla Dias (Tutora da Nina)",
    status: "vip_inativo",
    visits: 6,
    avgSpend: 366,
    grossProfit: 1500,
    lastVisitDays: 310,
  },
  {
    id: "promissor-02",
    name: "Felipe Barros (Tutor do Zeca)",
    status: "promissor",
    visits: 5,
    avgSpend: 40,
    grossProfit: -50,
    lastVisitDays: 70,
  },
  {
    id: "esporadico-01",
    name: "Lucas Santos (Tutor do Toddy)",
    status: "esporadico",
    visits: 1,
    avgSpend: 150,
    grossProfit: 80,
    lastVisitDays: 250,
  },
]

const segmentDescriptions: Record<StatusKey, { title: string; description: string; accentClass: string }> = {
  vip: {
    title: "Clientes VIP",
    description: "A base do faturamento. Sao os clientes que mais gastam e retornam sempre.",
    accentClass: "border-l-4 border-green-500 bg-green-50",
  },
  vip_inativo: {
    title: "VIPs Inativos",
    description: "Clientes valiosos que pararam de visitar. Precisam de acoes de reativacao.",
    accentClass: "border-l-4 border-amber-500 bg-amber-50",
  },
  promissor: {
    title: "Promissores",
    description: "Clientes com potencial para crescer. Estao engajados, mas ainda gastam pouco.",
    accentClass: "border-l-4 border-blue-500 bg-blue-50",
  },
  esporadico: {
    title: "Esporadicos",
    description: "Clientes ocasionais. Manter contato leve e constante ajuda a lembrar da loja.",
    accentClass: "border-l-4 border-slate-500 bg-slate-50",
  },
}

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
})

const numberFormatter = new Intl.NumberFormat("pt-BR", {
  maximumFractionDigits: 1,
})

function summarize(status: StatusKey) {
  const data = customers.filter((customer) => customer.status === status)
  const total = data.length
  if (total === 0) {
    return {
      count: 0,
      avgProfit: 0,
      avgSpend: 0,
      avgFrequency: 0,
      avgRecency: 0,
    }
  }

  const aggregate = data.reduce(
    (acc, item) => {
      acc.profit += item.grossProfit
      acc.spend += item.avgSpend
      acc.frequency += item.visits
      acc.recency += item.lastVisitDays
      return acc
    },
    { profit: 0, spend: 0, frequency: 0, recency: 0 }
  )

  return {
    count: total,
    avgProfit: aggregate.profit / total,
    avgSpend: aggregate.spend / total,
    avgFrequency: aggregate.frequency / total,
    avgRecency: aggregate.recency / total,
  }
}

function buildDetail(status: StatusKey): SegmentDetail {
  const summary = summarize(status)

  if (summary.count === 0) {
    switch (status) {
      case "vip":
        return {
          title: "Diagnostico dos clientes VIP",
          body: "Ainda nao ha clientes VIP registrados. Invista na fidelizacao para construir esse grupo.",
        }
      case "vip_inativo":
        return {
          title: "Diagnostico dos VIPs inativos",
          body: "Nenhum cliente VIP inativo. Continue monitorando os clientes valiosos para agir rapido se esfriarem.",
        }
      case "promissor":
        return {
          title: "Diagnostico dos clientes promissores",
          body: "Nenhum cliente promissor no momento. Observe quem responde bem as campanhas para trazer para este grupo.",
        }
      case "esporadico":
      default:
        return {
          title: "Diagnostico dos clientes esporadicos",
          body: "Sem clientes esporadicos cadastrados. Quando surgirem, mantenha comunicacoes leves para fortalecer a lembranca da marca.",
        }
    }
  }

  switch (status) {
    case "vip":
      return {
        title: "Diagnostico dos clientes VIP",
        body: `Voce tem ${summary.count} clientes neste grupo. Cada um gera em media ${currencyFormatter.format(summary.avgProfit)} de lucro e investe ${currencyFormatter.format(summary.avgSpend)} por visita. Esse grupo e o motor do seu faturamento: mantenha o encantamento!`,
        tips: [
          "Reforce beneficios exclusivos e agradecimentos personalizados.",
          "Antecipe necessidades com ofertas sob medida.",
        ],
      }
    case "vip_inativo":
      return {
        title: "Diagnostico dos VIPs inativos",
        body: `Ha ${summary.count} clientes valiosos sem visitar ha cerca de ${numberFormatter.format(summary.avgRecency)} dias. Juntos, eles ja entregaram ${currencyFormatter.format(summary.avgProfit * summary.count)} de lucro. Planeje uma acao especial para reconquista imediata.`,
        tips: [
          "Dispare mensagens personalizadas com recordacoes positivas.",
          "Ofereca um incentivo de retorno com prazo definido.",
        ],
      }
    case "promissor":
      return {
        title: "Diagnostico dos clientes promissores",
        body: `Os ${summary.count} clientes promissores visitam em media ${numberFormatter.format(summary.avgFrequency)} vezes e gastam ${currencyFormatter.format(summary.avgSpend)} por compra. Com cuidado continuo, podem migrar para o grupo VIP.`,
        tips: [
          "Crie combos e planos de recorrencia para aumentar ticket.",
          "Envie comunicacoes celebrando cada retorno.",
        ],
      }
    case "esporadico":
    default:
      return {
        title: "Diagnostico dos clientes esporadicos",
        body: `${summary.count} clientes aparecem a cada ${Math.round(summary.avgRecency)} dias em media e investem ${currencyFormatter.format(summary.avgSpend)} por visita. Foque primeiro nos grupos prioritarios, mas mantenha comunicacao leve para nao perder esses clientes.`,
        tips: [
          "Use campanhas sazonais para lembrar da loja.",
          "Envie lembretes breves com servicos essenciais.",
        ],
      }
  }
}

export function getSegments(): SegmentInfo[] {
  return statusOrder.map((status) => {
    const meta = segmentDescriptions[status]
    return {
      id: status,
      title: meta.title,
      description: meta.description,
      accentClass: meta.accentClass,
    }
  })
}

export function getCustomersByStatus(status: StatusKey): LtvCustomer[] {
  return customers.filter((customer) => customer.status === status)
}

export function getSegmentDetail(status: StatusKey): SegmentDetail {
  return buildDetail(status)
}

export function getSegmentCount(status: StatusKey): number {
  return getCustomersByStatus(status).length
}

