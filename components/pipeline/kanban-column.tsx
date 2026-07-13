"use client"

import { OpportunityCard } from "@/components/pipeline/opportunity-card"
import { getColumnStats } from "@/lib/pipeline-utils"
import type { Opportunity, OpportunityStage } from "@/lib/types/opportunity"
import { cn } from "@/lib/utils"
import { useDroppable } from "@dnd-kit/core"

export function KanbanColumn({
  stage,
  opportunities,
  onCardClick,
}: {
  stage: OpportunityStage
  opportunities: Opportunity[]
  onCardClick: (opportunity: Opportunity) => void
}) {
  const { setNodeRef, isOver } = useDroppable({ id: stage })
  const stats = getColumnStats(opportunities)

  return (
    <div
      className={cn(
        "flex w-64 shrink-0 flex-col rounded-lg border bg-muted/15",
        isOver && "ring-1 ring-foreground/20"
      )}
    >
      <div className="px-3 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-medium">{stage}</h3>
          <span className="text-xs text-muted-foreground tabular-nums">
            {stats.count}
          </span>
        </div>
        <p className="mt-0.5 text-[11px] text-muted-foreground">
          {stats.totalValue}
        </p>
      </div>

      <div
        ref={setNodeRef}
        className="flex min-h-[100px] flex-1 flex-col gap-2 overflow-y-auto px-2 pb-2"
      >
        {opportunities.map((opportunity) => (
          <OpportunityCard
            key={opportunity.id}
            opportunity={opportunity}
            onClick={() => onCardClick(opportunity)}
          />
        ))}
        {opportunities.length === 0 ? (
          <div className="rounded-md border border-dashed px-3 py-6 text-center text-xs text-muted-foreground">
            Drop here
          </div>
        ) : null}
      </div>
    </div>
  )
}
