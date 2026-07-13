"use client"

import { getTaskStats } from "@/lib/data/tasks"
import type { Task } from "@/lib/types/task"
import { cn } from "@/lib/utils"

const statConfig = [
  { key: "myTasks", label: "My Tasks" },
  { key: "dueToday", label: "Due Today" },
  { key: "overdue", label: "Overdue" },
  { key: "completedThisWeek", label: "Done This Week" },
  { key: "upcomingThisWeek", label: "Upcoming" },
  { key: "followUpsPending", label: "Follow-ups" },
] as const

export function TasksStats({ tasks }: { tasks: Task[] }) {
  const stats = getTaskStats(tasks)

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {statConfig.map((item) => (
        <div
          key={item.key}
          className="rounded-xl border bg-card px-4 py-3"
        >
          <p className="text-xs text-muted-foreground">{item.label}</p>
          <p
            className={cn(
              "mt-0.5 text-2xl font-semibold tabular-nums",
              item.key === "overdue" && stats.overdue > 0 && "text-rose-600"
            )}
          >
            {stats[item.key]}
          </p>
        </div>
      ))}
    </div>
  )
}
