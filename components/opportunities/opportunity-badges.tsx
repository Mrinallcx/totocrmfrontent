import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { OpportunityPriority, OpportunityStage } from "@/lib/types/opportunity"

const stageStyles: Record<OpportunityStage, string> = {
  Lead: "border-slate-200 bg-slate-50 text-slate-700",
  Qualifying: "border-sky-200 bg-sky-50 text-sky-700",
  Forecast: "border-violet-200 bg-violet-50 text-violet-700",
  Pipeline: "border-indigo-200 bg-indigo-50 text-indigo-700",
  "Mandate Signed": "border-emerald-200 bg-emerald-50 text-emerald-700",
  Lost: "border-rose-200 bg-rose-50 text-rose-700",
}

export function StageBadge({ stage }: { stage: OpportunityStage }) {
  return (
    <Badge variant="outline" className={cn("font-normal", stageStyles[stage])}>
      {stage}
    </Badge>
  )
}

const priorityStyles: Record<OpportunityPriority, string> = {
  High: "border-rose-200 bg-rose-50 text-rose-700",
  Medium: "border-amber-200 bg-amber-50 text-amber-700",
  Low: "border-border bg-muted text-muted-foreground",
}

export function PriorityBadge({ priority }: { priority: OpportunityPriority }) {
  return (
    <Badge variant="outline" className={cn("rounded-full font-normal", priorityStyles[priority])}>
      {priority}
    </Badge>
  )
}
