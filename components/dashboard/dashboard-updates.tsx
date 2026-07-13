import Link from "next/link"

import {
  PriorityBadge,
  StageBadge,
} from "@/components/opportunities/opportunity-badges"
import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { DashboardSection } from "@/components/dashboard/dashboard-section"
import type { DashboardActivity, DashboardOpportunityRow } from "@/lib/types/dashboard"

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

type DashboardUpdatesProps = {
  opportunities: DashboardOpportunityRow[]
  activities: DashboardActivity[]
  briefing: string[]
}

export function DashboardUpdates({
  opportunities,
  activities,
  briefing,
}: DashboardUpdatesProps) {
  return (
    <DashboardSection
      title="Updates"
      href="/activity"
      linkLabel="Activity"
      className="lg:col-span-2"
    >
      <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr]">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-muted-foreground">
              Needs attention
            </p>
            <Link
              href="/opportunities"
              className="text-xs text-muted-foreground underline-offset-4 hover:underline"
            >
              All opportunities
            </Link>
          </div>

          <div className="divide-y rounded-md border">
            {opportunities.slice(0, 4).map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between gap-3 px-3 py-2.5"
              >
                <div className="min-w-0 space-y-1">
                  <Link
                    href={`/opportunities/${row.id}`}
                    className="block truncate text-sm font-medium underline-offset-4 hover:underline"
                  >
                    {row.name}
                  </Link>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <StageBadge stage={row.stage} />
                    <PriorityBadge priority={row.priority} />
                    <span className="text-xs text-muted-foreground">
                      {row.owner} · {row.lastActivity}
                    </span>
                  </div>
                </div>
                <Badge variant="secondary" className="shrink-0 font-normal">
                  {row.nextAction}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        <Separator orientation="vertical" className="hidden md:block" />
        <Separator className="md:hidden" />

        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">Recent</p>

          <div className="divide-y rounded-md border">
            {activities.slice(0, 4).map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-2.5 px-3 py-2.5"
              >
                <Avatar className="size-7 shrink-0">
                  <AvatarFallback className="text-[10px]">
                    {initials(activity.actor)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-snug">
                    <span className="font-medium">{activity.actor}</span>{" "}
                    <span className="text-muted-foreground">
                      {activity.summary}
                    </span>
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {activity.timeLabel}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {briefing[0] ? (
        <div className="mt-3 rounded-md border border-amber-200/80 bg-amber-50/50 px-3 py-2 text-xs text-amber-900">
          {briefing[0]}
        </div>
      ) : null}
    </DashboardSection>
  )
}
