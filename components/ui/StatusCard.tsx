import { ReactNode } from "react"
import { Lightbulb } from "lucide-react"
import { Card } from "@/components/ui/card"
import { StatusKey, SegmentDetail } from "@/services/ltvService"

export type CardState = "closed" | "list" | "diag"

type StatusCardProps = {
  id: StatusKey
  title: string
  description: string
  count: number
  accentClass: string
  state: CardState
  onCycle: (id: StatusKey) => void
  detail: SegmentDetail
  renderList?: () => ReactNode
}

export function StatusCard({
  id,
  title,
  description,
  count,
  accentClass,
  state,
  onCycle,
  detail,
  renderList,
}: StatusCardProps) {
  const isOpen = state !== "closed"
  const showDiagnostic = state === "diag"
  const contentId = `${id}-content`
  const listTestId = `${id}-list`
  const diagnosticTestId = `${id}-diagnostic`

  return (
    <Card
      className={`border shadow-sm transition-colors duration-200 ${accentClass} ${
        isOpen ? "shadow-md" : "hover:border-slate-300"
      }`}
    >
      <div className="flex flex-col">
        <button
          type="button"
          role="button"
          onClick={() => onCycle(id)}
          className="flex items-start justify-between gap-3 rounded-t-lg bg-transparent p-4 text-left focus-visible:outline-none focus-visible:ring focus-visible:ring-offset-2"
          aria-expanded={isOpen}
          aria-controls={contentId}
        >
          <div className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-slate-700">{title}</span>
            <p className="text-xs text-slate-600">{description}</p>
          </div>
          <span className="text-2xl font-bold text-slate-700">{count}</span>
        </button>

        <div
          id={contentId}
          className={`overflow-hidden px-4 pb-4 transition-all duration-300 ease-out ${
            isOpen ? "max-h-[36rem] opacity-100" : "max-h-0 opacity-0"
          }`}
          aria-hidden={!isOpen}
        >
          {isOpen && (
            <div data-testid={listTestId} className="space-y-4">
              <div className="rounded-lg bg-white/50 p-3 ring-1 ring-inset ring-slate-100">
                {renderList ? renderList() : <p className="text-sm text-slate-500">Sem informacoes para exibir.</p>}
              </div>

              {showDiagnostic && (
                <div
                  data-testid={diagnosticTestId}
                  className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 shadow-sm transition-opacity duration-300 ease-out"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/80">
                      <Lightbulb className="h-4 w-4 text-yellow-700" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-yellow-900">{detail.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-yellow-800">{detail.body}</p>
                      {detail.tips && detail.tips.length > 0 && (
                        <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-yellow-900">
                          {detail.tips.map((tip, index) => (
                            <li key={index}>{tip}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}
