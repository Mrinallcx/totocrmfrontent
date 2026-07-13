"use client"

import * as React from "react"

import { DashboardCharts } from "@/components/dashboard/dashboard-charts"
import { DashboardKPIs } from "@/components/dashboard/dashboard-kpis"
import { DashboardPanels } from "@/components/dashboard/dashboard-panels"
import { DashboardTimeFilter } from "@/components/dashboard/dashboard-time-filter"
import {
  aiBriefingLines,
  attentionOpportunities,
  dailyMetrics,
  followUpSegments,
  myDayTasks,
  pipelineStageCounts,
  recentActivities,
  relationshipStats,
  teamMembers,
  upcomingMeetings,
} from "@/lib/data/dashboard"
import { getDefaultDateRange, getKPIsForRange } from "@/lib/dashboard-utils"
import type { DateRange } from "@/lib/types/dashboard"

export function DashboardPageClient() {
  const [range, setRange] = React.useState<DateRange>(() =>
    getDefaultDateRange("month")
  )

  const kpis = React.useMemo(
    () => getKPIsForRange(dailyMetrics, range),
    [range]
  )

  return (
    <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
      <DashboardTimeFilter range={range} onRangeChange={setRange} />
      <DashboardKPIs kpis={kpis} />
      <DashboardCharts
        metrics={dailyMetrics}
        range={range}
        stages={pipelineStageCounts}
      />
      <DashboardPanels
        range={range}
        metrics={dailyMetrics}
        tasks={myDayTasks}
        meetings={upcomingMeetings}
        stages={pipelineStageCounts}
        followUps={followUpSegments}
        relationships={relationshipStats}
        activities={recentActivities}
        opportunities={attentionOpportunities}
        briefing={aiBriefingLines}
        team={teamMembers}
      />
    </div>
  )
}
