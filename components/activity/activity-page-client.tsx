"use client"

import * as React from "react"

import { ActivityFeed } from "@/components/activity/activity-feed"
import { useAppAuth } from "@/components/providers/auth-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  getActivityStats,
  groupActivitiesByDay,
  platformActivities,
} from "@/lib/data/activity"
import { crmUser } from "@/lib/navigation"
import type { PlatformActivityType } from "@/lib/types/activity"
import { SearchIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

const PAGE_SIZE = 10

const typeFilters = [
  { value: "all", label: "All types" },
  { value: "email_sent", label: "Emails" },
  { value: "opportunity_created", label: "Opportunities" },
  { value: "task_completed", label: "Tasks" },
  { value: "follow_up_created", label: "Follow-ups" },
  { value: "meeting_completed", label: "Meetings" },
  { value: "document_uploaded", label: "Documents" },
  { value: "calendar_synced", label: "Calendar" },
] as const

function matchesTypeFilter(
  type: PlatformActivityType,
  filter: (typeof typeFilters)[number]["value"]
) {
  if (filter === "all") return true
  if (filter === "email_sent") {
    return type === "email_sent" || type === "email_received"
  }
  if (filter === "opportunity_created") {
    return (
      type === "opportunity_created" ||
      type === "opportunity_moved" ||
      type === "opportunity_updated" ||
      type === "deal_closed"
    )
  }
  if (filter === "task_completed") {
    return (
      type === "task_created" ||
      type === "task_completed" ||
      type === "task_assigned"
    )
  }
  if (filter === "follow_up_created") return type === "follow_up_created"
  if (filter === "meeting_completed") {
    return type === "meeting_scheduled" || type === "meeting_completed"
  }
  if (filter === "document_uploaded") return type === "document_uploaded"
  if (filter === "calendar_synced") return type === "calendar_synced"
  return true
}

export function ActivityPageClient() {
  const { data: session } = useAppAuth()
  const currentUserEmail = session?.user?.email ?? crmUser.email
  const currentUserName = session?.user?.name ?? crmUser.name

  const [search, setSearch] = React.useState("")
  const [typeFilter, setTypeFilter] =
    React.useState<(typeof typeFilters)[number]["value"]>("all")
  const [scope, setScope] = React.useState<"all" | "mine">("all")
  const [page, setPage] = React.useState(0)

  const filteredActivities = React.useMemo(() => {
    const query = search.trim().toLowerCase()

    return platformActivities.filter((activity) => {
      if (scope === "mine" && activity.actorEmail !== currentUserEmail) {
        return false
      }

      if (!matchesTypeFilter(activity.type, typeFilter)) {
        return false
      }

      if (!query) return true

      return (
        activity.summary.toLowerCase().includes(query) ||
        activity.actor.toLowerCase().includes(query) ||
        activity.entityName?.toLowerCase().includes(query)
      )
    })
  }, [currentUserEmail, scope, search, typeFilter])

  React.useEffect(() => {
    setPage(0)
  }, [search, scope, typeFilter])

  const totalPages = Math.max(1, Math.ceil(filteredActivities.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages - 1)

  const paginatedActivities = React.useMemo(() => {
    const start = currentPage * PAGE_SIZE
    return filteredActivities.slice(start, start + PAGE_SIZE)
  }, [currentPage, filteredActivities])

  const groups = React.useMemo(
    () => groupActivitiesByDay(paginatedActivities),
    [paginatedActivities]
  )

  const stats = React.useMemo(
    () => getActivityStats(filteredActivities),
    [filteredActivities]
  )

  return (
    <div className="flex min-h-0 flex-1 flex-col items-center px-4 py-8 md:px-6">
      <div className="flex w-full max-w-xl flex-col gap-6 text-left">
        <header className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">Activity</h1>
          <p className="text-sm text-muted-foreground">
            {stats.today} today · {stats.thisWeek} this week
          </p>
        </header>

        <div className="flex flex-col gap-3">
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search activity..."
              className="h-9 border-0 bg-muted/50 pl-9 shadow-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ToggleGroup
              value={[scope]}
              onValueChange={(value) =>
                value[0] && setScope(value[0] as "all" | "mine")
              }
              variant="outline"
              size="sm"
              spacing={0}
            >
              <ToggleGroupItem value="all" className="h-7 px-3 text-xs">
                Everyone
              </ToggleGroupItem>
              <ToggleGroupItem value="mine" className="h-7 px-3 text-xs">
                {currentUserName}
              </ToggleGroupItem>
            </ToggleGroup>

            <Select
              value={typeFilter}
              onValueChange={(value) =>
                value &&
                setTypeFilter(value as (typeof typeFilters)[number]["value"])
              }
            >
              <SelectTrigger className="h-7 w-auto gap-1 border-0 bg-muted/50 px-3 text-xs shadow-none">
                <SelectValue />
              </SelectTrigger>
              <SelectContent align="start">
                <SelectGroup>
                  {typeFilters.map((filter) => (
                    <SelectItem key={filter.value} value={filter.value}>
                      {filter.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>

        <ActivityFeed groups={groups} />

        {filteredActivities.length > PAGE_SIZE ? (
          <div className="flex items-center justify-between border-t border-border/60 pt-4">
            <p className="text-xs text-muted-foreground">
              Page {currentPage + 1} of {totalPages}
            </p>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={currentPage === 0}
              >
                <ChevronLeftIcon />
              </Button>
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() =>
                  setPage((p) => Math.min(totalPages - 1, p + 1))
                }
                disabled={currentPage >= totalPages - 1}
              >
                <ChevronRightIcon />
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
