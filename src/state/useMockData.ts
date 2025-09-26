import type { Cliente } from "../lib/types";

export const mockClientes: Cliente[] = [
  {
    id: "1",
    nomeTutor: "Ana",
    nomePet: "Rex",
    especie: "Cão",
    fidelidade: 3,
    visitas: [{ data: "2025-08-01" }, { data: "2025-09-01" }],
    vendas: [
      { data: "2025-08-01", valor: 120 },
      { data: "2025-09-01", valor: 150 },
    ],
    tags: ["VIP"],
  },
  {
    id: "2",
    nomeTutor: "Pedro",
    nomePet: "Luna",
    especie: "Gato",
    fidelidade: 2,
    visitas: [
      { data: "2025-07-15" },
      { data: "2025-08-20" },
      { data: "2025-09-10" },
    ],
    vendas: [
      { data: "2025-07-15", valor: 80 },
      { data: "2025-08-20", valor: 200 },
    ],
    tags: ["Ativo"],
  },
  // Adicionar mais mocks conforme necessário
];

export const useMockData = () => {
  return { clientes: mockClientes };
};
