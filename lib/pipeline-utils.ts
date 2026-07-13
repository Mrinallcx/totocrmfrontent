import type {
  Opportunity,
  OpportunityStage,
  PipelineSort,
} from "@/lib/types/opportunity"
import { opportunityStages } from "@/lib/types/opportunity"

export function parseMoneyValue(value: string) {
  const normalized = value.replace(/[$,]/g, "").trim().toUpperCase()
  const match = normalized.match(/^([\d.]+)([KMB])?$/)
  if (!match) return 0
  const amount = Number(match[1])
  const unit = match[2]
  if (unit === "B") return amount * 1000
  if (unit === "M") return amount
  if (unit === "K") return amount / 1000
  return amount
}

export function formatMillions(value: number) {
  if (value >= 1000) return `$${(value / 1000).toFixed(1)}B`
  return `$${Math.round(value)}M`
}

export function sortOpportunities(
  opportunities: Opportunity[],
  sort: PipelineSort
): Opportunity[] {
  const sorted = [...opportunities]

  switch (sort) {
    case "highest-value":
      return sorted.sort(
        (a, b) => parseMoneyValue(b.dealSize) - parseMoneyValue(a.dealSize)
      )
    case "highest-probability":
      return sorted.sort((a, b) => b.probability - a.probability)
    case "recently-updated":
      return sorted.sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated))
    case "expected-close":
      return sorted.sort((a, b) =>
        a.expectedClose.localeCompare(b.expectedClose)
      )
    case "newest":
    default:
      return sorted.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded))
  }
}

export function getPipelineStats(opportunities: Opportunity[]) {
  const open = opportunities.filter((o) => o.status === "Open")
  const won = opportunities.filter((o) => o.status === "Won")
  const lost = opportunities.filter((o) => o.status === "Lost")
  const pipelineValue = open.reduce(
    (sum, o) => sum + parseMoneyValue(o.dealSize),
    0
  )
  const forecastRevenue = open.reduce(
    (sum, o) => sum + parseMoneyValue(o.expectedFee),
    0
  )

  return {
    total: opportunities.length,
    pipelineValue: formatMillions(pipelineValue),
    forecastRevenue: formatMillions(forecastRevenue),
    closingThisMonth: open.filter((o) =>
      o.expectedClose.toLowerCase().includes("aug")
    ).length,
    won: won.length,
    lost: lost.length,
    avgProbability: open.length
      ? Math.round(
          open.reduce((sum, o) => sum + o.probability, 0) / open.length
        )
      : 0,
    avgDealSize: open.length
      ? formatMillions(pipelineValue / open.length)
      : "$0M",
    winRate: opportunities.length
      ? Math.round((won.length / (won.length + lost.length || 1)) * 100)
      : 0,
  }
}

export function getColumnStats(opportunities: Opportunity[]) {
  const totalValue = opportunities.reduce(
    (sum, o) => sum + parseMoneyValue(o.dealSize),
    0
  )
  const avgProbability = opportunities.length
    ? Math.round(
        opportunities.reduce((sum, o) => sum + o.probability, 0) /
          opportunities.length
      )
    : 0

  return {
    count: opportunities.length,
    totalValue: formatMillions(totalValue),
    avgProbability,
  }
}

export function groupByStage(opportunities: Opportunity[]) {
  return opportunityStages.reduce(
    (acc, stage) => {
      acc[stage] = opportunities.filter((o) => o.stage === stage)
      return acc
    },
    {} as Record<OpportunityStage, Opportunity[]>
  )
}

const timelineMonths = [
  "July 2026",
  "August 2026",
  "September 2026",
  "October 2026",
]

export function getTimelineMonth(opp: Opportunity) {
  const close = opp.expectedClose.toLowerCase()
  if (close.includes("aug")) return "August 2026"
  if (close.includes("sep")) return "September 2026"
  if (close.includes("oct")) return "October 2026"
  if (close.includes("q3")) return "September 2026"
  if (close.includes("q4")) return "October 2026"
  const index = Number(opp.id.replace(/\D/g, "")) || 0
  return timelineMonths[index % timelineMonths.length]
}

export function groupByTimelineMonth(opportunities: Opportunity[]) {
  return timelineMonths.reduce(
    (acc, month) => {
      acc[month] = opportunities.filter((o) => getTimelineMonth(o) === month)
      return acc
    },
    {} as Record<string, Opportunity[]>
  )
}

export function getStageDistribution(opportunities: Opportunity[]) {
  return opportunityStages.map((stage) => ({
    stage,
    count: opportunities.filter((o) => o.stage === stage).length,
  }))
}

export function getCommodityDistribution(opportunities: Opportunity[]) {
  const map = new Map<string, number>()
  for (const opp of opportunities) {
    map.set(opp.commodity, (map.get(opp.commodity) ?? 0) + 1)
  }
  return Array.from(map.entries())
    .map(([commodity, count]) => ({ commodity, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6)
}

export function getOwnerDistribution(opportunities: Opportunity[]) {
  const map = new Map<string, number>()
  for (const opp of opportunities) {
    map.set(opp.owner, (map.get(opp.owner) ?? 0) + 1)
  }
  return Array.from(map.entries()).map(([owner, count]) => ({ owner, count }))
}

export function getDealHealthCounts(opportunities: Opportunity[]) {
  const healths = ["Healthy", "At Risk", "Blocked", "Stalled"] as const
  return healths.map((health) => ({
    health,
    count: opportunities.filter((o) => o.dealHealth === health).length,
  }))
}

export function getFunnelData(opportunities: Opportunity[]) {
  return opportunityStages
    .filter((s) => s !== "Lost")
    .map((stage) => ({
      stage,
      value: opportunities.filter((o) => o.stage === stage).length,
    }))
}
