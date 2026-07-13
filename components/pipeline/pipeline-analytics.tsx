"use client"

import type { Opportunity } from "@/lib/types/opportunity"
import {
  getCommodityDistribution,
  getDealHealthCounts,
  getOwnerDistribution,
  getPipelineStats,
  getStageDistribution,
} from "@/lib/pipeline-utils"

function SimpleBar({
  label,
  value,
  max,
}: {
  label: string
  value: number
  max: number
}) {
  const width = max > 0 ? Math.round((value / max) * 100) : 0

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="truncate text-muted-foreground">{label}</span>
        <span className="shrink-0 font-medium tabular-nums">{value}</span>
      </div>
      <div className="h-1 rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-foreground/25 transition-all"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  )
}

export function PipelineSummary({ opportunities }: { opportunities: Opportunity[] }) {
  const stats = getPipelineStats(opportunities)
  const stages = getStageDistribution(opportunities)
  const health = getDealHealthCounts(opportunities)
  const owners = getOwnerDistribution(opportunities)
  const commodities = getCommodityDistribution(opportunities).slice(0, 4)

  const maxStage = Math.max(...stages.map((s) => s.count), 1)
  const maxOwner = Math.max(...owners.map((o) => o.count), 1)
  const maxCommodity = Math.max(...commodities.map((c) => c.count), 1)

  return (
    <div className="space-y-4 border-t pt-4">
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
        <span>
          Avg deal <strong className="font-medium text-foreground">{stats.avgDealSize}</strong>
        </span>
        <span>
          Win rate <strong className="font-medium text-foreground">{stats.winRate}%</strong>
        </span>
        <span>
          Avg probability <strong className="font-medium text-foreground">{stats.avgProbability}%</strong>
        </span>
        <span>
          Sales cycle <strong className="font-medium text-foreground">47 days</strong>
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {health.map((item) => (
          <span
            key={item.health}
            className="rounded-md bg-muted/60 px-2.5 py-1 text-xs text-muted-foreground"
          >
            {item.health} · <span className="font-medium text-foreground">{item.count}</span>
          </span>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="space-y-2.5">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            By stage
          </p>
          {stages.map((item) => (
            <SimpleBar
              key={item.stage}
              label={item.stage}
              value={item.count}
              max={maxStage}
            />
          ))}
        </div>

        <div className="space-y-2.5">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            By owner
          </p>
          {owners.map((item) => (
            <SimpleBar
              key={item.owner}
              label={item.owner}
              value={item.count}
              max={maxOwner}
            />
          ))}
        </div>

        <div className="space-y-2.5">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            By commodity
          </p>
          {commodities.map((item) => (
            <SimpleBar
              key={item.commodity}
              label={item.commodity}
              value={item.count}
              max={maxCommodity}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// Keep exports for any existing imports — both map to the same simple summary.
export const PipelineInsights = PipelineSummary
export const PipelineAnalytics = () => null
