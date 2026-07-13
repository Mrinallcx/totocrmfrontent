import type { OpportunityPriority, OpportunityStage } from "@/lib/types/opportunity"

export const dashboardPeriods = [
  "week",
  "month",
  "quarter",
  "year",
  "custom",
] as const

export type DashboardPeriod = (typeof dashboardPeriods)[number]

export type DateRange = {
  period: DashboardPeriod
  start: string
  end: string
  label: string
}

export type DashboardKPI = {
  id: string
  label: string
  value: string
  change: number
  changeLabel: string
}

export type DailyMetric = {
  date: string
  activities: number
  meetings: number
  newContacts: number
  newOpportunities: number
  forecastFee: number
}

export type PipelineStageCount = {
  stage: OpportunityStage
  count: number
}

export type DashboardTask = {
  id: string
  title: string
  priority: "high" | "medium" | "low"
  dueLabel: string
}

export type DashboardActivity = {
  id: string
  actor: string
  summary: string
  timestamp: string
  timeLabel: string
}

export type DashboardOpportunityRow = {
  id: string
  name: string
  stage: OpportunityStage
  lastActivity: string
  owner: string
  nextAction: string
  priority: OpportunityPriority
}

export type DashboardMeeting = {
  id: string
  time: string
  company: string
  dayLabel: "Today" | "Tomorrow"
}

export type FollowUpSegment = {
  label: string
  count: number
}

export type RelationshipStat = {
  label: string
  value: number
}

export type TeamMemberStat = {
  id: string
  name: string
  initials: string
  contacts: number
  activities: number
  openOpportunities: number
}
