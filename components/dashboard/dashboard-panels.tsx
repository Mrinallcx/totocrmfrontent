import Link from "next/link"

import { DashboardUpdates } from "@/components/dashboard/dashboard-updates"
import {
  DashboardInlineStats,
  DashboardMuted,
  DashboardRow,
  DashboardSection,
} from "@/components/dashboard/dashboard-section"
import { filterDailyMetrics } from "@/lib/dashboard-utils"
import type {
  DailyMetric,
  DashboardActivity,
  DashboardMeeting,
  DashboardOpportunityRow,
  DashboardTask,
  DateRange,
  FollowUpSegment,
  PipelineStageCount,
  RelationshipStat,
  TeamMemberStat,
} from "@/lib/types/dashboard"

function formatCurrency(value: number) {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1_000) return `$${Math.round(value / 1_000)}K`
  return `$${value}`
}

function sumMetrics(
  data: DailyMetric[],
  key: keyof Pick<
    DailyMetric,
    "activities" | "meetings" | "newContacts" | "newOpportunities" | "forecastFee"
  >
) {
  return data.reduce((total, item) => total + item[key], 0)
}

const priorityDot = {
  high: "bg-rose-500",
  medium: "bg-amber-500",
  low: "bg-muted-foreground/40",
} as const

type DashboardPanelsProps = {
  range: DateRange
  metrics: DailyMetric[]
  tasks: DashboardTask[]
  meetings: DashboardMeeting[]
  stages: PipelineStageCount[]
  followUps: FollowUpSegment[]
  relationships: RelationshipStat[]
  activities: DashboardActivity[]
  opportunities: DashboardOpportunityRow[]
  briefing: string[]
  team: TeamMemberStat[]
}

export function DashboardPanels({
  range,
  metrics,
  tasks,
  meetings,
  stages,
  followUps,
  relationships,
  activities,
  opportunities,
  briefing,
  team,
}: DashboardPanelsProps) {
  const periodData = filterDailyMetrics(metrics, range)

  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <DashboardSection title="Today" href="/tasks" linkLabel="Tasks">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="mb-1 text-xs text-muted-foreground">Tasks</p>
            {tasks.slice(0, 3).map((task) => (
              <DashboardRow key={task.id}>
                <span className="flex min-w-0 items-center gap-1.5 truncate">
                  <span
                    className={`size-1.5 shrink-0 rounded-full ${priorityDot[task.priority]}`}
                  />
                  {task.title}
                </span>
                <DashboardMuted>{task.dueLabel}</DashboardMuted>
              </DashboardRow>
            ))}
          </div>
          <div>
            <p className="mb-1 text-xs text-muted-foreground">Meetings</p>
            {meetings.slice(0, 3).map((meeting) => (
              <DashboardRow key={meeting.id}>
                <span className="truncate">
                  {meeting.time} {meeting.company}
                </span>
                <DashboardMuted>{meeting.dayLabel}</DashboardMuted>
              </DashboardRow>
            ))}
            <Link
              href="/calendar"
              className="mt-1 inline-block text-xs text-muted-foreground underline-offset-4 hover:underline"
            >
              Calendar
            </Link>
          </div>
        </div>
      </DashboardSection>

      <DashboardSection title="Snapshot">
        <DashboardInlineStats
          items={stages.map((stage) => ({
            label: stage.stage,
            value: stage.count,
          }))}
        />
        <div className="mt-2">
          <DashboardInlineStats
            items={[
              ...followUps.map((item) => ({
                label: item.label,
                value: item.count,
              })),
              ...relationships.map((item) => ({
                label: item.label,
                value: item.value,
              })),
            ]}
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {range.label}:{" "}
          <span className="text-foreground">
            {sumMetrics(periodData, "activities")} activities ·{" "}
            {sumMetrics(periodData, "meetings")} meetings ·{" "}
            {formatCurrency(sumMetrics(periodData, "forecastFee"))} forecast
          </span>
        </p>
      </DashboardSection>

      <DashboardUpdates
        opportunities={opportunities}
        activities={activities}
        briefing={briefing}
      />

      <DashboardSection title="Team" className="lg:col-span-2">
        <DashboardInlineStats
          items={team.map((member) => ({
            label: member.name,
            value: `${member.activities} act · ${member.openOpportunities} deals`,
          }))}
        />
      </DashboardSection>
    </div>
  )
}
