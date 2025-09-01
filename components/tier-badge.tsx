import { type ClientTier, TIER_CONFIG } from "@/lib/client-classification"
import { cn } from "@/lib/utils"

interface TierBadgeProps {
  tier: ClientTier
  className?: string
}

export function TierBadge({ tier, className }: TierBadgeProps) {
  const config = TIER_CONFIG[tier]

  return (
    <div className="group relative">
      <div
        className={cn(
          "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border",
          config.color,
          className,
        )}
      >
        <span>{config.emoji}</span>
        <span>{config.label}</span>
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10 w-64">
        <div className="font-medium mb-1">{config.description}</div>
        <div className="text-gray-300">Ação recomendada: {config.action}</div>
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
      </div>
    </div>
  )
}
