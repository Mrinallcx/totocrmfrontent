"use client"

import { groupByTimelineMonth } from "@/lib/pipeline-utils"
import type { Opportunity } from "@/lib/types/opportunity"

export function PipelineTimelineView({
  opportunities,
  onCardClick,
}: {
  opportunities: Opportunity[]
  onCardClick: (opportunity: Opportunity) => void
}) {
  const grouped = groupByTimelineMonth(opportunities)
  const months = Object.keys(grouped)

  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex min-w-max gap-4">
        {months.map((month) => (
          <div key={month} className="w-56 shrink-0">
            <h3 className="mb-2 text-xs font-medium text-muted-foreground uppercase tracking-wide">
              {month}
            </h3>
            <div className="space-y-2">
              {grouped[month].map((opportunity) => (
                <button
                  key={opportunity.id}
                  type="button"
                  onClick={() => onCardClick(opportunity)}
                  className="w-full rounded-lg border bg-card px-3 py-2.5 text-left transition-colors hover:bg-muted/40"
                >
                  <p className="truncate text-sm font-medium">{opportunity.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {opportunity.organization}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {opportunity.dealSize} · {opportunity.probability}%
                  </p>
                </button>
              ))}
              {grouped[month].length === 0 ? (
                <p className="py-4 text-center text-xs text-muted-foreground">
                  No deals
                </p>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
