Contexto: Você
é
um
expert
em
UI / UX
e
desenvolvedor
frontend
sênior.Sua
tarefa
é
criar
uma
página
de
dashboard
interativa
e
moderna
chamada
\"Diagnóstico Estratégico de Clientes". O objetivo principal da página é fornecer insights acionáveis de forma rápida e visual. A página deve ser construída com React, TypeScript, Tailwind CSS e componentes da biblioteca shadcn/ui. Use ícones da lucide-react.

Estrutura Geral da Página:
A página terá um layout de duas colunas com espaçamento consistente:

Barra Lateral Esquerda (largura fixa, aprox. 30-35%): A área de navegação principal, contendo cards clicáveis para cada segmento de cliente.
\
Área de Conteúdo Principal (largura flexível, restante
do espaço)
: Contém o cabeçalho dinâmico, ações e a tabela detalhada de clientes.

1. Barra Lateral Esquerda (Navegação por Segmentos):

Título: Um <h2> com font-bold e o texto "Segmentos de Clentes".

Cards de Segmento: Uma lista vertical de 4 componentes Card de shadcn/ui. Cada card deve ser clicável (cursor-pointer) e ter um efeito de hover sutil (hover:bg-slate-50).

Estrutura de cada card:

Uma borda colorida na esquerda para identificação visual (border-l-4).
\
Dentro
do card, um layout
flex
com
justify - between
e
items - center
para
o
título
e
a
contagem.
\
Título
do Segmento: (ex: Clientes VIP)
.
\
Contagem de Clientes: Um número grande e em negrito.

Conceito: Um parágrafo de texto descritivo abaixo
do título.

Card 1
: Clientes VIP
\
Cor da Borda: Verde (border-green-500).

Título: Clientes VIP.

Conceito: São seus clientes mais valiosos e ativos. A base
do seu faturamento
e
lealdade.
\
Card 2: VIPs Inativos
\
Cor da Borda: Âmbar/Amarelo (border-amber-500).

Título: VIPs Inativos.

Conceito: Clientes importantes que não compram há algum tempo. Representam uma grande oportunidade de reativação.

Card 3: Promissores

Cor da Borda: Azul (border-blue-500).

Título: Promissores.

Conceito: Clientes ativos e frequentes que ainda têm potencial para aumentar o valor de suas compras.

Card 4: Esporádicos

Cor da Borda: Cinza (border-slate-400).

Título: Esporádicos.

Conceito: Compram com baixa frequência e baixo valor. O objetivo é aumentar o engajamento aos poucos.

2. Área de Conteúdo Principal (Direita):

Cabeçalho Dinâmico: Um título <h1> cujo texto é atualizado com base no segmento selecionado. Exemplo: <h1>Exibindo Clientes VIP</h1>.

Barra de Ações: Um layout flex com justify-between.

À esquerda: Um Input com ícone de busca (Search) e placeholder "Buscar cliente no segmento...".

À direita: Um Button com o texto "Exportar Relatório" e um ícone de download (Download).

Tabela de Dados (Table): Exibe a lista de clientes
do segmento ativo.

Colunas
e
Formatação:
\
Ranking de Valor: Cabeçalho com tooltip \"Classificação do cliente por percentil de Lucro Bruto.". O conteúdo deve ser uma Badge (ex: 💎 Diamante, 🏅 Ouro).

Nome
do Cliente: Texto simples.

Lucro
Bruto: Cabeçalho
com
tooltip
\"Receita Total (LTV) - Custo dos Produtos Vendidos (CMV)\". Conteúdo formatado como moeda (R$). Use text-red-500 para valores negativos.

Margem: Cabeçalho com tooltip "Percentual de Lucro Bruto sobre o LTV". Conteúdo formatado como porcentagem (%).

LTV: Cabeçalho com tooltip "Valor total de faturamento do cliente.". Conteúdo formatado como moeda (R$).

Recência: Cabeçalho com tooltip "Tempo desde a última compra.". Conteúdo em dias (ex: "15d"). Use text-amber-500 font-semibold se o valor
for maior que 90 dias.

Frequência
: Cabeçalho com tooltip "Número de compras por ano.\". Conteúdo como texto (ex: "14/ano\").\

3. Interatividade e Comportamento:

Estado Padrão: Ao carregar a página, o segmento \"Clientes VIP" deve aparecer selecionado por padrão, e a tabela deve mostrar apenas os clientes deste grupo.

Navegação por Segmento: Ao clicar em um card de segmento na barra lateral, o card clicado deve receber um estilo visual de "ativo" (ex: um fundo bg-slate-100). O título e a tabela na área principal devem ser atualizados para mostrar APENAS os clientes que pertencem ao segmento selecionado.

Feedback Visual: As linhas da tabela devem ter um efeito de hover (hover:bg-slate-50) para indicar que são selecionáveis.

4. Dados Fictícios para Popular a UI:

Use esta estrutura de dados TypeScript para preencher a página de forma realista, garantindo que todos os casos de uso sejam visíveis.

TypeScript

type Customer = {
  name: string
  ranking: "Diamante" | "Ouro" | "Prata" | "Bronze"
  status: "Clientes VIP" | "VIPs Inativos" | "Promissores" | "Esporádicos"
  grossProfit: number
  margin: number
  ltv: number
  recency: number
  frequency: number
}

const customers: Customer[] = [
  // Clientes VIP
  {
    name: "Clínica Pet Saúde",
    ranking: "Diamante",
    status: "Clientes VIP",
    grossProfit: 37914,
    margin: 89.5,
    ltv: 42339,
    recency: 16,
    frequency: 16,
  },
  {
    name: "Clínica Dr. Bichos",
    ranking: "Ouro",
    status: "Clientes VIP",
    grossProfit: 28039,
    margin: 91.0,
    ltv: 30820,
    recency: 24,
    frequency: 4,
  },

  // VIPs Inativos
  {
    name: "Pet Care Express",
    ranking: "Diamante",
    status: "VIPs Inativos",
    grossProfit: 40553,
    margin: 86.9,
    ltv: 46687,
    recency: 287,
    frequency: 14,
  },
  {
    name: "Hospital Veterinário Central",
    ranking: "Ouro",
    status: "VIPs Inativos",
    grossProfit: 35255,
    margin: 67.4,
    ltv: 52310,
    recency: 353,
    frequency: 17,
  },

  // Promissores
  {
    name: "Pet Shop Mundo Pet",
    ranking: "Prata",
    status: "Promissores",
    grossProfit: 4046,
    margin: 18.1,
    ltv: 22373,
    recency: 5,
    frequency: 21,
  },
  {
    name: "Veterinária Amor aos Animais",
    ranking: "Bronze",
    status: "Promissores",
    grossProfit: -5970,
    margin: -43.2,
    ltv: 13833,
    recency: 20,
    frequency: 2,
  },

  // Esporádicos
  {
    name: "Cliente Fim de Semana",
    ranking: "Bronze",
    status: "Esporádicos",
    grossProfit: 250,
    margin: 30.0,
    ltv: 800,
    recency: 150,
    frequency: 1,
  },
]
