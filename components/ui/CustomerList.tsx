import { LtvCustomer } from "@/services/ltvService"

type CustomerListProps = {
  customers: LtvCustomer[]
}

export function CustomerList({ customers }: CustomerListProps) {
  if (customers.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-200 bg-white/40 p-4 text-sm text-slate-500">
        Nenhum cliente neste grupo.
      </div>
    )
  }

  return (
    <ul className="flex flex-col gap-3" aria-live="polite">
      {customers.map((customer) => (
        <li
          key={customer.id}
          className="rounded-lg border border-slate-200 bg-white/80 p-3 shadow-sm transition-colors hover:bg-white"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-slate-800">{customer.name}</p>
            <span className="text-xs font-semibold text-slate-500">{customer.visits} visitas</span>
          </div>
          <dl className="mt-2 grid grid-cols-2 gap-2 text-xs text-slate-600">
            <div className="flex flex-col">
              <dt className="font-medium text-slate-500">Ticket medio</dt>
              <dd className="font-mono">{customer.avgSpend.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</dd>
            </div>
            <div className="flex flex-col">
              <dt className="font-medium text-slate-500">Lucro acumulado</dt>
              <dd className="font-mono">{customer.grossProfit.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</dd>
            </div>
            <div className="flex flex-col">
              <dt className="font-medium text-slate-500">Ultima visita</dt>
              <dd>{customer.lastVisitDays} dias</dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  )
}
