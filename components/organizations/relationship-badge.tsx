import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { RelationshipHealth } from "@/lib/types/organization"

const healthStyles: Record<RelationshipHealth, string> = {
  Excellent: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Good: "border-sky-200 bg-sky-50 text-sky-700",
  Average: "border-amber-200 bg-amber-50 text-amber-700",
  Weak: "border-rose-200 bg-rose-50 text-rose-700",
  Inactive: "border-border bg-muted text-muted-foreground",
}

export function RelationshipBadge({
  health,
  score,
  compact = false,
}: {
  health: RelationshipHealth
  score: number
  compact?: boolean
}) {
  if (compact) {
    return (
      <span className="text-sm font-medium tabular-nums">{score}%</span>
    )
  }

  return (
    <Badge
      variant="outline"
      className={cn("font-normal", healthStyles[health])}
    >
      {health} · {score}%
    </Badge>
  )
}
