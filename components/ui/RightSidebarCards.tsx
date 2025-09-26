import { useCallback, useMemo, useState } from "react"
import {
  getCustomersByStatus,
  getSegmentDetail,
  getSegments,
  StatusKey,
} from "@/services/ltvService"
import { CustomerList } from "@/components/ui/CustomerList"
import { CardState, StatusCard } from "@/components/ui/StatusCard"

type OpenState = {
  openCardId: StatusKey | null
  openLevel: CardState | null
}

export function RightSidebarCards() {
  const segments = useMemo(() => getSegments(), [])
  const customersByStatus = useMemo(() => {
    const entries = new Map<StatusKey, ReturnType<typeof getCustomersByStatus>>()
    segments.forEach((segment) => {
      entries.set(segment.id, getCustomersByStatus(segment.id))
    })
    return entries
  }, [segments])

  const [openState, setOpenState] = useState<OpenState>({ openCardId: null, openLevel: null })

  const handleCycle = useCallback((id: StatusKey) => {
    setOpenState((current) => {
      if (current.openCardId !== id) {
        return { openCardId: id, openLevel: "list" }
      }

      if (current.openLevel === "list") {
        return { openCardId: id, openLevel: "diag" }
      }

      return { openCardId: null, openLevel: null }
    })
  }, [])

  return (
    <div className="flex flex-col gap-4" aria-label="Segmentos de clientes">
      {segments.map((segment) => {
        const customers = customersByStatus.get(segment.id) ?? []
        const detail = getSegmentDetail(segment.id)
        const count = customers.length
        const isActive = openState.openCardId === segment.id
        const state: CardState = isActive ? openState.openLevel ?? "closed" : "closed"

        const renderList = () => <CustomerList customers={customers} />

        return (
          <StatusCard
            key={segment.id}
            id={segment.id}
            title={segment.title}
            description={segment.description}
            count={count}
            accentClass={segment.accentClass}
            state={state}
            onCycle={handleCycle}
            detail={detail}
            renderList={renderList}
          />
        )
      })}
    </div>
  )
}

