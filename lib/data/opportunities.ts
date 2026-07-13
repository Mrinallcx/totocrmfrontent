import { defaultOrganizations } from "@/lib/data/organizations"
import type { Opportunity } from "@/lib/types/opportunity"
import {
  dealTypes,
  opportunityCommodities,
  opportunityPriorities,
  opportunitySources,
  opportunityStages,
} from "@/lib/types/opportunity"

const owners = ["Steven", "Monty", "Mrinal", "Alex", "Nina"]

const opportunityNames = [
  "Gold Tokenization Round",
  "Silver ETF Mandate",
  "Copper Mining Advisory",
  "Lithium Fund Placement",
  "Energy Transition SAFE",
  "Real Estate Token Fund",
  "Nickel Commodity Desk",
  "Institutional Gold Vault",
  "Tokenized Commodities Fund",
  "Cross-Border Mining Deal",
]

const countries = ["UK", "US", "Switzerland", "Singapore", "UAE", "Australia"]
const dealHealthOptions = ["Healthy", "At Risk", "Blocked", "Stalled"] as const
const nextTasks = [
  "Send follow-up email",
  "Schedule IC presentation",
  "Review term sheet",
  "Prepare proposal deck",
  "Confirm stakeholder call",
]
const meetings = [
  "BlackRock IC review — Fri 10:30",
  "Goldman pipeline call — Mon 14:00",
  "UBS mandate discussion — Wed 11:00",
  "No meeting scheduled",
]
const notes = [
  "Decision committee reviewing proposal this week.",
  "Awaiting legal feedback on SAFE terms.",
  "Strong interest from economic buyer.",
  "Need follow-up on pricing structure.",
]
const tagPool = ["Gold", "Institutional", "SAFE", "High Value", "Priority", "Tokenization", "APAC", "Strategic"]

function pick<T>(items: readonly T[], index: number): T {
  return items[index % items.length]
}

function createOpportunity(index: number): Opportunity {
  const org = defaultOrganizations[index % defaultOrganizations.length]
  const stage = pick(opportunityStages, index)
  const isLost = stage === "Lost"
  const isWon = stage === "Mandate Signed"
  const probability = isLost ? 0 : isWon ? 100 : 25 + ((index * 11) % 70)
  const added = new Date()
  added.setDate(added.getDate() - (index % 120))
  const updated = new Date()
  updated.setDate(updated.getDate() - (index % 14))

  const name =
    index === 0
      ? "Gold Tokenization Round"
      : `${pick(opportunityNames, index)} — ${org.name}`

  return {
    id: `opp-${index + 1}`,
    name,
    organizationId: org.id,
    organization: org.name,
    commodity: index === 0 ? "Gold" : pick(opportunityCommodities, index),
    dealSize: index === 0 ? "$50M" : `$${15 + (index % 10) * 5}M`,
    expectedFee: index === 0 ? "$120K" : `$${60 + (index % 8) * 15}K`,
    probability: index === 0 ? 85 : probability,
    stage: index === 0 ? "Forecast" : stage,
    priority: pick(opportunityPriorities, index),
    owner: index === 0 ? "Steven" : pick(owners, index),
    expectedClose: index === 0 ? "15 Aug 2026" : `Q${(index % 4) + 1} 2026`,
    lastActivity: pick(["Today", "Yesterday", "2 days ago", "1 week ago"], index),
    openTasks: 2 + (index % 6),
    dealType: index === 0 ? "SAFE" : pick(dealTypes, index),
    source: pick(opportunitySources, index),
    status: isLost ? "Lost" : isWon ? "Won" : "Open",
    tags: [pick(tagPool, index), pick(tagPool, index + 3)].filter(
      (t, i, arr) => arr.indexOf(t) === i
    ),
    dateAdded: added.toISOString().split("T")[0],
    lastUpdated: updated.toISOString().split("T")[0],
    country: pick(countries, index),
    meetingsCount: 1 + (index % 5),
    emailsCount: 2 + (index % 8),
    documentsCount: index % 5,
    commentsCount: index % 7,
    dealHealth: pick(dealHealthOptions, index),
    nextTask: pick(nextTasks, index),
    upcomingMeeting: pick(meetings, index),
    latestNote: pick(notes, index),
  }
}

export const defaultOpportunities: Opportunity[] = Array.from(
  { length: 50 },
  (_, i) => createOpportunity(i)
)

export function getOpportunityFilterOptions(opportunities: Opportunity[]) {
  return {
    owners: [...new Set(opportunities.map((o) => o.owner))].sort(),
    organizations: [...new Set(opportunities.map((o) => o.organization))].sort(),
    commodities: [...new Set(opportunities.map((o) => o.commodity))].sort(),
    countries: [...new Set(opportunities.map((o) => o.country))].sort(),
  }
}

export function assignOpportunityIds(
  opportunities: Array<Omit<Opportunity, "id"> & { id?: string }>,
  existing: Opportunity[]
): Opportunity[] {
  const maxId = existing.reduce((max, opp) => {
    const numeric = Number(opp.id.replace(/\D/g, ""))
    return Number.isNaN(numeric) ? max : Math.max(max, numeric)
  }, existing.length)

  return opportunities.map((opp, index) => {
    const { id: _ignored, ...rest } = opp

    return {
      ...rest,
      openTasks: rest.openTasks ?? 0,
      tags: rest.tags ?? [],
      country: rest.country ?? "UK",
      meetingsCount: rest.meetingsCount ?? 0,
      emailsCount: rest.emailsCount ?? 0,
      documentsCount: rest.documentsCount ?? 0,
      commentsCount: rest.commentsCount ?? 0,
      dealHealth: rest.dealHealth ?? "Healthy",
      nextTask: rest.nextTask ?? "",
      upcomingMeeting: rest.upcomingMeeting ?? "",
      latestNote: rest.latestNote ?? "",
      id: `opp-${maxId + index + 1}`,
    }
  })
}
