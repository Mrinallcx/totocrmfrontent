"use client"

import { Button } from "@/components/ui/button"
import { CalendarPlusIcon, PlusIcon } from "lucide-react"

export function TasksHeader({
  onNewTask,
  onScheduleFollowUp,
}: {
  onNewTask: () => void
  onScheduleFollowUp: () => void
}) {
  return (
    <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Tasks & Follow-ups</h2>
        <p className="text-sm text-muted-foreground">
          Manage your daily work, reminders, and follow-ups.
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button size="sm" onClick={onNewTask}>
          <PlusIcon data-icon="inline-start" />
          New Task
        </Button>
        <Button size="sm" variant="outline" onClick={onScheduleFollowUp}>
          <CalendarPlusIcon data-icon="inline-start" />
          Schedule Follow-up
        </Button>
      </div>
    </div>
  )
}
