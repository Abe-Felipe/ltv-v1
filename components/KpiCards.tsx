import { CreditCard, Repeat, Clock, Wallet, HelpCircle } from "lucide-react";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import React from "react";

const METRICS = [
  {
    key: "ticketMedio",
    title: "Ticket Médio",
    icon: CreditCard,
    help: "Valor médio gasto por compra/venda.",
    format: (v: number) =>
      v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
  },
  {
    key: "frequenciaMedia",
    title: "Frequência Média",
    icon: Repeat,
    help: "Média de compras/visitas por cliente na janela analisada.",
    format: (v: number) =>
      v.toLocaleString("pt-BR", { maximumFractionDigits: 2 }),
  },
  {
    key: "retencaoMediaMeses",
    title: "Retenção Média (meses)",
    icon: Clock,
    help: "Tempo médio entre a primeira e a última compra/visita (em meses).",
    format: (v: number) =>
      v.toLocaleString("pt-BR", { maximumFractionDigits: 2 }),
  },
  {
    key: "ltvMedio",
    title: "LTV Médio",
    icon: Wallet,
    help: "Lifetime Value médio: quanto cada cliente gera em receita ao longo do tempo.",
    format: (v: number) =>
      v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
  },
] as const;

type Props = {
  ticketMedio: number;
  frequenciaMedia: number;
  retencaoMediaMeses: number;
  ltvMedio: number;
};

const KpiCards: React.FC<Props> = (props) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {METRICS.map((m) => {
        const Icon = m.icon;
        const value = props[m.key as keyof Props] ?? 0;
        return (
          <div
            key={m.key}
            className="bg-white rounded-xl shadow p-4 flex flex-col h-full"
          >
            <div className="flex items-center mb-2">
              <Icon className="w-5 h-5 text-gray-400 mr-2" />
              <span className="text-sm text-gray-500 font-medium flex-1">
                {m.title}
              </span>
              <Popover className="relative">
                <PopoverButton className="ml-1 text-gray-400 hover:text-gray-600 focus:outline-none">
                  <HelpCircle className="w-4 h-4" />
                </PopoverButton>
                <PopoverPanel className="absolute z-10 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm text-gray-700">
                  {m.help}
                </PopoverPanel>
              </Popover>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {m.format(value)}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default KpiCards;
