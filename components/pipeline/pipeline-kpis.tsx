"use client"

import { getPipelineStats } from "@/lib/pipeline-utils"
import type { Opportunity } from "@/lib/types/opportunity"

export function PipelineKpis({ opportunities }: { opportunities: Opportunity[] }) {
  const stats = getPipelineStats(opportunities)

  return (
    <p className="text-sm text-muted-foreground">
      <span className="font-medium text-foreground">{stats.total}</span> opportunities
      {" · "}
      <span className="font-medium text-foreground">{stats.pipelineValue}</span> pipeline
      {" · "}
      <span className="font-medium text-foreground">{stats.forecastRevenue}</span> forecast
      {" · "}
      <span className="font-medium text-foreground">{stats.closingThisMonth}</span> closing this month
      {" · "}
      <span className="font-medium text-foreground">{stats.won}</span> won
      {" · "}
      <span className="font-medium text-foreground">{stats.lost}</span> lost
    </p>
  )
}
