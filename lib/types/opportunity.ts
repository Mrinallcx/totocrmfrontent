export const opportunityStages = [
  "Lead",
  "Qualifying",
  "Forecast",
  "Pipeline",
  "Mandate Signed",
  "Lost",
] as const

export const opportunityPriorities = ["High", "Medium", "Low"] as const

export const dealTypes = [
  "SAFE",
  "Equity",
  "Advisory",
  "Tokenization",
  "Structured Product",
  "Fund Placement",
] as const

export const opportunityCommodities = [
  "Gold",
  "Silver",
  "Copper",
  "Lithium",
  "Nickel",
  "Energy",
  "Real Estate",
  "Mixed",
] as const

export const opportunitySources = [
  "Referral",
  "Inbound",
  "Conference",
  "Partner Intro",
  "Outbound",
  "Existing Client",
] as const

export type OpportunityStage = (typeof opportunityStages)[number]
export type OpportunityPriority = (typeof opportunityPriorities)[number]
export type DealType = (typeof dealTypes)[number]

export type DealHealth = "Healthy" | "At Risk" | "Blocked" | "Stalled"

export type Opportunity = {
  id: string
  name: string
  organizationId: string
  organization: string
  commodity: string
  dealSize: string
  expectedFee: string
  probability: number
  stage: OpportunityStage
  priority: OpportunityPriority
  owner: string
  expectedClose: string
  lastActivity: string
  openTasks: number
  dealType: DealType
  source: string
  status: "Open" | "Won" | "Lost"
  tags: string[]
  dateAdded: string
  lastUpdated: string
  country: string
  meetingsCount: number
  emailsCount: number
  documentsCount: number
  commentsCount: number
  dealHealth: DealHealth
  nextTask: string
  upcomingMeeting: string
  latestNote: string
}

export type OpportunityFilters = {
  search: string
  stage: string
  priority: string
  owner: string
  commodity: string
  organization: string
  dealType: string
  status: string
  country: string
  probability: string
}

export type PipelineSort =
  | "newest"
  | "highest-value"
  | "highest-probability"
  | "recently-updated"
  | "expected-close"

export type PipelineView = "kanban" | "table" | "timeline"

export const defaultOpportunityFilters: OpportunityFilters = {
  search: "",
  stage: "all",
  priority: "all",
  owner: "all",
  commodity: "all",
  organization: "all",
  dealType: "all",
  status: "all",
  country: "all",
  probability: "all",
}

export function filterOpportunities(
  opportunities: Opportunity[],
  filters: OpportunityFilters
): Opportunity[] {
  return opportunities.filter((opp) => {
    if (filters.search) {
      const q = filters.search.toLowerCase()
      if (
        !opp.name.toLowerCase().includes(q) &&
        !opp.organization.toLowerCase().includes(q)
      ) {
        return false
      }
    }
    if (filters.stage !== "all" && opp.stage !== filters.stage) return false
    if (filters.priority !== "all" && opp.priority !== filters.priority) {
      return false
    }
    if (filters.owner !== "all" && opp.owner !== filters.owner) return false
    if (filters.commodity !== "all" && opp.commodity !== filters.commodity) {
      return false
    }
    if (
      filters.organization !== "all" &&
      opp.organization !== filters.organization
    ) {
      return false
    }
    if (filters.dealType !== "all" && opp.dealType !== filters.dealType) {
      return false
    }
    if (filters.status !== "all" && opp.status !== filters.status) return false
    if (filters.country !== "all" && opp.country !== filters.country) return false
    if (filters.probability !== "all") {
      if (filters.probability === "high" && opp.probability < 70) return false
      if (filters.probability === "medium" && (opp.probability < 40 || opp.probability >= 70)) {
        return false
      }
      if (filters.probability === "low" && opp.probability >= 40) return false
    }
    return true
  })
}
