"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import type { Cliente } from "../lib/types";
import { useMemo } from "react";

export type EnrichedCliente = Cliente & {
  aov: number;
  frequency: number;
  ltv: number;
  lastVisitDays: number;
  segmento: string;
  frequencyLabel: string;
  tags: string[];
};

interface ClientsTableProps {
  clientes: EnrichedCliente[];
  sortBy?: "ltv" | "ticket" | "frequency" | "lastVisit";
}

const SEGMENTO_COLORS: Record<string, string> = {
  VIP: "bg-green-100 text-green-800",
  ATIVOS: "bg-blue-100 text-blue-800",
  ATENCAO: "bg-yellow-100 text-yellow-800",
  ESPORADICOS: "bg-gray-100 text-gray-800",
};

export const ClientsTable = ({ clientes, sortBy }: ClientsTableProps) => {
  // Memoize sorted clientes
  const sortedClientes = useMemo(() => {
    return [...clientes].sort((a, b) => {
      switch (sortBy) {
        case "ltv":
          return b.ltv - a.ltv;
        case "ticket":
          return b.aov - a.aov;
        case "frequency":
          return b.frequency - a.frequency;
        case "lastVisit":
          return a.lastVisitDays - b.lastVisitDays;
        default:
          return 0;
      }
    });
  }, [clientes, sortBy]);

  return (
    <Table>
      <TableHeader className="bg-slate-100">
        <TableRow>
          <TableHead scope="col" className="text-left font-bold text-slate-600">
            Frequência
          </TableHead>
          <TableHead scope="col" className="font-bold text-slate-600">
            Cliente
          </TableHead>
          <TableHead
            scope="col"
            className="text-center font-bold text-slate-600"
          >
            Espécie
          </TableHead>
          <TableHead
            scope="col"
            className="text-center font-bold text-slate-600"
          >
            Visitas
          </TableHead>
          <TableHead
            scope="col"
            className="text-right font-bold text-slate-600"
          >
            LTV
          </TableHead>
          <TableHead
            scope="col"
            className="text-right font-bold text-slate-600"
          >
            Ticket Médio
          </TableHead>
          <TableHead
            scope="col"
            className="text-right font-bold text-slate-600"
          >
            Última Visita
          </TableHead>
          <TableHead scope="col" className="font-bold text-slate-600">
            Status
          </TableHead>
          <TableHead scope="col" className="font-bold text-slate-600">
            Tags
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sortedClientes.map((cliente: EnrichedCliente) => (
          <TableRow key={cliente.id} className="border-b hover:bg-slate-50">
            <TableCell role="cell" className="py-2 text-sm">
              <Badge variant="outline">{cliente.frequencyLabel}</Badge>
            </TableCell>
            <TableCell
              role="cell"
              className="py-2 text-sm font-medium text-slate-800"
            >
              {cliente.nomeTutor} ({cliente.nomePet})
            </TableCell>
            <TableCell role="cell" className="py-2 text-center text-sm">
              {cliente.especie}
            </TableCell>
            <TableCell role="cell" className="py-2 text-center text-sm">
              {cliente.frequency}
            </TableCell>
            <TableCell
              role="cell"
              className="py-2 text-right font-mono text-sm font-semibold text-blue-600"
            >
              R$ {cliente.ltv.toFixed(2)}
            </TableCell>
            <TableCell
              role="cell"
              className="py-2 text-right font-mono text-sm"
            >
              R$ {cliente.aov.toFixed(2)}
            </TableCell>
            <TableCell role="cell" className="py-2 text-right text-sm">
              {cliente.lastVisitDays === Infinity
                ? "Nunca"
                : `${cliente.lastVisitDays} dias`}
            </TableCell>
            <TableCell role="cell" className="py-2">
              <span
                className={`px-2 py-1 rounded text-xs font-semibold ${
                  SEGMENTO_COLORS[cliente.segmento] ||
                  "bg-gray-100 text-gray-800"
                }`}
              >
                {cliente.segmento}
              </span>
            </TableCell>
            <TableCell role="cell" className="py-2">
              <div className="flex flex-wrap gap-1">
                {cliente.tags.map((tag: string) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="cursor-default"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
