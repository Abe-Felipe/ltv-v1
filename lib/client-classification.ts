export interface Client {
  id: string
  name: string
  ltv: number // Lifetime Value (receita bruta total)
  cmv: number // Custo da Mercadoria Vendida
  lastPurchaseDate: Date
  purchaseFrequency: number // compras por ano
  productCategories: number // mix de produtos
}

export interface ClientWithMetrics extends Client {
  grossProfit: number // LTV - CMV
  margin: number // (grossProfit / ltv) * 100
  recency: number // dias desde última compra
  tier: ClientTier
  tierScore: {
    profitability: number // 0-100
    engagement: number // 0-100
  }
}

export enum ClientTier {
  CHAMPION = "champion",
  SLEEPING_GIANT = "sleeping_giant",
  POTENTIAL = "potential",
  OCCASIONAL = "occasional",
}

export const TIER_CONFIG = {
  [ClientTier.CHAMPION]: {
    label: "Campeão",
    emoji: "🏅",
    description: "Alto valor + Alto engajamento. Seus melhores clientes - mantenha-os satisfeitos!",
    action: "Foque em retenção e programas VIP",
    color: "text-green-600 bg-green-50 border-green-200",
  },
  [ClientTier.SLEEPING_GIANT]: {
    label: "Gigante Adormecido",
    emoji: "😴",
    description: "Alto valor + Baixo engajamento. Clientes valiosos que precisam ser reativados.",
    action: "Campanhas de reativação e ofertas especiais",
    color: "text-blue-600 bg-blue-50 border-blue-200",
  },
  [ClientTier.POTENTIAL]: {
    label: "De Potencial",
    emoji: "🌱",
    description: "Baixo valor + Alto engajamento. Clientes frequentes com potencial de crescimento.",
    action: "Estratégias de upsell e cross-sell",
    color: "text-yellow-600 bg-yellow-50 border-yellow-200",
  },
  [ClientTier.OCCASIONAL]: {
    label: "Ocasional",
    emoji: "👤",
    description: "Baixo valor + Baixo engajamento. Clientes esporádicos.",
    action: "Campanhas de conscientização e promoções",
    color: "text-gray-600 bg-gray-50 border-gray-200",
  },
}

export function calculateClientMetrics(client: Client): ClientWithMetrics {
  const grossProfit = client.ltv - client.cmv
  const margin = client.ltv > 0 ? (grossProfit / client.ltv) * 100 : 0
  const recency = Math.floor((Date.now() - client.lastPurchaseDate.getTime()) / (1000 * 60 * 60 * 24))

  // Calculate profitability score (0-100)
  const profitabilityScore = Math.min(100, Math.max(0, (grossProfit / 10000) * 100)) // Assuming R$ 10k as max reference

  // Calculate engagement score (0-100) based on recency, frequency, and product mix
  const recencyScore = Math.max(0, 100 - (recency / 365) * 100) // Penalize old purchases
  const frequencyScore = Math.min(100, (client.purchaseFrequency / 12) * 100) // 12 purchases/year = 100%
  const mixScore = Math.min(100, (client.productCategories / 5) * 100) // 5 categories = 100%
  const engagementScore = recencyScore * 0.5 + frequencyScore * 0.3 + mixScore * 0.2

  // Determine tier based on scores
  const tier = classifyClientTier(profitabilityScore, engagementScore)

  return {
    ...client,
    grossProfit,
    margin,
    recency,
    tier,
    tierScore: {
      profitability: Math.round(profitabilityScore),
      engagement: Math.round(engagementScore),
    },
  }
}

function classifyClientTier(profitability: number, engagement: number): ClientTier {
  const highProfitability = profitability >= 50
  const highEngagement = engagement >= 50

  if (highProfitability && highEngagement) {
    return ClientTier.CHAMPION
  } else if (highProfitability && !highEngagement) {
    return ClientTier.SLEEPING_GIANT
  } else if (!highProfitability && highEngagement) {
    return ClientTier.POTENTIAL
  } else {
    return ClientTier.OCCASIONAL
  }
}

export function generateMockClients(): Client[] {
  const names = [
    "Clínica Veterinária São Francisco",
    "Pet Shop Amigo Fiel",
    "Hospital Veterinário Central",
    "Clínica Dr. Bichos",
    "Pet Care Premium",
    "Veterinária Vida Animal",
    "Pet Shop Patinhas",
    "Clínica Veterinária Esperança",
    "Hospital Animal 24h",
    "Pet Shop Mundo Pet",
    "Clínica Veterinária Bem Estar",
    "Pet Care Express",
    "Veterinária Amor aos Animais",
    "Clínica Pet Saúde",
    "Hospital Veterinário Elite",
  ]

  return names.map((name, index) => ({
    id: `client-${index + 1}`,
    name,
    ltv: Math.floor(Math.random() * 50000) + 5000, // R$ 5k - 55k
    cmv: Math.floor(Math.random() * 20000) + 2000, // R$ 2k - 22k
    lastPurchaseDate: new Date(Date.now() - Math.floor(Math.random() * 365 * 24 * 60 * 60 * 1000)), // Last year
    purchaseFrequency: Math.floor(Math.random() * 24) + 1, // 1-24 purchases/year
    productCategories: Math.floor(Math.random() * 8) + 1, // 1-8 categories
  }))
}
