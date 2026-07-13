import type {
  DailyMetric,
  DashboardActivity,
  DashboardMeeting,
  DashboardOpportunityRow,
  DashboardTask,
  FollowUpSegment,
  PipelineStageCount,
  RelationshipStat,
  TeamMemberStat,
} from "@/lib/types/dashboard"

function daysAgo(days: number) {
  const date = new Date()
  date.setDate(date.getDate() - days)
  date.setHours(0, 0, 0, 0)
  return date
}

function toDateString(date: Date) {
  return date.toISOString().slice(0, 10)
}

function seededValue(seed: number, min: number, max: number) {
  const value = Math.abs(Math.sin(seed * 12.9898) * 43758.5453)
  return Math.round(min + (value % 1) * (max - min))
}

export function generateDailyMetrics(): DailyMetric[] {
  const metrics: DailyMetric[] = []
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  for (let offset = 364; offset >= 0; offset -= 1) {
    const date = new Date(today)
    date.setDate(today.getDate() - offset)
    const seed = offset + 1

    metrics.push({
      date: toDateString(date),
      activities: seededValue(seed, 8, 42),
      meetings: seededValue(seed + 3, 0, 6),
      newContacts: seededValue(seed + 5, 2, 18),
      newOpportunities: seededValue(seed + 7, 0, 4),
      forecastFee: seededValue(seed + 11, 40_000, 180_000),
    })
  }

  return metrics
}

export const dailyMetrics = generateDailyMetrics()

export const pipelineStageCounts: PipelineStageCount[] = [
  { stage: "Lead", count: 18 },
  { stage: "Qualifying", count: 14 },
  { stage: "Forecast", count: 11 },
  { stage: "Pipeline", count: 9 },
  { stage: "Mandate Signed", count: 6 },
  { stage: "Lost", count: 4 },
]

export const myDayTasks: DashboardTask[] = [
  {
    id: "task-1",
    title: "Follow up with BlackRock",
    priority: "high",
    dueLabel: "Due today",
  },
  {
    id: "task-2",
    title: "Call HSBC",
    priority: "medium",
    dueLabel: "Due today",
  },
  {
    id: "task-3",
    title: "Review SAFE Agreement",
    priority: "low",
    dueLabel: "Due today",
  },
  {
    id: "task-4",
    title: "Goldman Sachs overdue by 5 days",
    priority: "high",
    dueLabel: "Overdue",
  },
]

export const recentActivities: DashboardActivity[] = [
  {
    id: "dash-act-1",
    actor: "Steven",
    summary: "emailed BlackRock",
    timestamp: daysAgo(0).toISOString(),
    timeLabel: "1h ago",
  },
  {
    id: "dash-act-2",
    actor: "Monty",
    summary: "created Opportunity — HSBC SAFE",
    timestamp: daysAgo(0).toISOString(),
    timeLabel: "2h ago",
  },
  {
    id: "dash-act-3",
    actor: "Mrinal",
    summary: "updated MEDDIC on Rio Tinto",
    timestamp: daysAgo(1).toISOString(),
    timeLabel: "Yesterday",
  },
  {
    id: "dash-act-4",
    actor: "Steven",
    summary: "synced Google Calendar",
    timestamp: daysAgo(1).toISOString(),
    timeLabel: "Yesterday",
  },
  {
    id: "dash-act-5",
    actor: "Telegram",
    summary: "imported 5 contacts",
    timestamp: daysAgo(2).toISOString(),
    timeLabel: "2 days ago",
  },
]

export const attentionOpportunities: DashboardOpportunityRow[] = [
  {
    id: "opp-1",
    name: "BlackRock Gold",
    stage: "Forecast",
    lastActivity: "12 days ago",
    owner: "Steven",
    nextAction: "Follow Up",
    priority: "High",
  },
  {
    id: "opp-2",
    name: "HSBC SAFE",
    stage: "Lead",
    lastActivity: "Yesterday",
    owner: "Monty",
    nextAction: "Schedule Meeting",
    priority: "Medium",
  },
  {
    id: "opp-3",
    name: "Rio Tinto",
    stage: "Pipeline",
    lastActivity: "5 days ago",
    owner: "Mrinal",
    nextAction: "Send Proposal",
    priority: "Medium",
  },
  {
    id: "opp-4",
    name: "Goldman Structured Note",
    stage: "Qualifying",
    lastActivity: "3 days ago",
    owner: "Steven",
    nextAction: "Call Contact",
    priority: "High",
  },
]

export const upcomingMeetings: DashboardMeeting[] = [
  { id: "meet-1", time: "09:30", company: "BlackRock", dayLabel: "Today" },
  { id: "meet-2", time: "11:00", company: "Goldman Sachs", dayLabel: "Today" },
  { id: "meet-3", time: "15:30", company: "Rio Tinto", dayLabel: "Today" },
  { id: "meet-4", time: "10:00", company: "UBS", dayLabel: "Tomorrow" },
  { id: "meet-5", time: "14:00", company: "JP Morgan", dayLabel: "Tomorrow" },
]

export const followUpSegments: FollowUpSegment[] = [
  { label: "Awaiting Us", count: 24 },
  { label: "Awaiting Them", count: 31 },
  { label: "Scheduled", count: 18 },
  { label: "Overdue", count: 9 },
]

export const relationshipStats: RelationshipStat[] = [
  { label: "My Contacts", value: 212 },
  { label: "Active This Month", value: 47 },
  { label: "Need Follow-up", value: 18 },
  { label: "Inactive 30+ Days", value: 39 },
]

export const aiBriefingLines = [
  "You haven't contacted BlackRock in 16 days.",
  "Goldman viewed your proposal yesterday.",
  "Three investors were added overnight.",
  "Rio Tinto has no next touch scheduled.",
  "Two opportunities now qualify for Forecast.",
]

export const teamMembers: TeamMemberStat[] = [
  {
    id: "team-1",
    name: "Steven",
    initials: "ST",
    contacts: 48,
    activities: 12,
    openOpportunities: 8,
  },
  {
    id: "team-2",
    name: "Monty",
    initials: "MO",
    contacts: 1200,
    activities: 22,
    openOpportunities: 14,
  },
  {
    id: "team-3",
    name: "Rishabh",
    initials: "RI",
    contacts: 560,
    activities: 18,
    openOpportunities: 11,
  },
  {
    id: "team-4",
    name: "Mrinal",
    initials: "MR",
    contacts: 80,
    activities: 9,
    openOpportunities: 6,
  },
]
