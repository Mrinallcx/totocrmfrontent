"use client"

import { PriorityBadge } from "@/components/tasks/task-badges"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Task } from "@/lib/types/task"
import { Building2Icon, ClockIcon, UserIcon } from "lucide-react"

function FollowUpCard({ task }: { task: Task }) {
  return (
    <div className="rounded-lg border p-3 transition-colors hover:bg-muted/40">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{task.contactName ?? "—"}</p>
          <p className="truncate text-xs text-muted-foreground">{task.organization}</p>
        </div>
        <PriorityBadge priority={task.priority} />
      </div>
      <div className="mt-2 space-y-1 text-xs text-muted-foreground">
        <p className="flex items-center gap-1.5">
          <ClockIcon className="size-3 shrink-0" />
          Last: {task.lastInteraction ?? "—"}
        </p>
        <p className="flex items-center gap-1.5">
          <UserIcon className="size-3 shrink-0" />
          Next: {task.nextAction ?? task.title}
        </p>
      </div>
    </div>
  )
}

function FollowUpGroup({
  title,
  tasks,
}: {
  title: string
  tasks: Task[]
}) {
  if (!tasks.length) return null

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {title}
      </p>
      <div className="space-y-2">
        {tasks.slice(0, 3).map((task) => (
          <FollowUpCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  )
}

export function FollowUpSection({ tasks }: { tasks: Task[] }) {
  const followUps = tasks.filter(
    (t) =>
      (t.isFollowUp || t.taskType === "Follow-up") &&
      t.status !== "Completed" &&
      t.status !== "Cancelled"
  )

  const today = new Date().toISOString().split("T")[0]
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const tomorrowStr = tomorrow.toISOString().split("T")[0]
  const weekEnd = new Date()
  weekEnd.setDate(weekEnd.getDate() + 7)

  const todayTasks = followUps.filter((t) => t.dueDate === today)
  const tomorrowTasks = followUps.filter((t) => t.dueDate === tomorrowStr)
  const weekTasks = followUps.filter((t) => {
    const due = new Date(`${t.dueDate}T12:00:00`)
    return due > tomorrow && due <= weekEnd
  })
  const overdueTasks = followUps.filter((t) => t.dueDate < today)

  return (
    <Card className="shadow-none">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Building2Icon className="size-4 text-muted-foreground" />
          Follow-ups
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <FollowUpGroup title="Today's Follow-ups" tasks={todayTasks} />
        <FollowUpGroup title="Tomorrow" tasks={tomorrowTasks} />
        <FollowUpGroup title="This Week" tasks={weekTasks} />
        <FollowUpGroup title="Overdue" tasks={overdueTasks} />
      </CardContent>
    </Card>
  )
}
