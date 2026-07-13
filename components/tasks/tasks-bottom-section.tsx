"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Task } from "@/lib/types/task"
import { CheckCircle2Icon, HistoryIcon } from "lucide-react"

export function TasksBottomSection({ tasks }: { tasks: Task[] }) {
  const today = new Date().toISOString().split("T")[0]
  const weekAgo = new Date()
  weekAgo.setDate(weekAgo.getDate() - 7)
  const weekAgoStr = weekAgo.toISOString().split("T")[0]

  const completedToday = tasks.filter(
    (t) => t.status === "Completed" && t.updatedAt === today
  )
  const completedWeek = tasks.filter(
    (t) => t.status === "Completed" && t.updatedAt >= weekAgoStr
  )
  const recent = [...tasks]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 5)

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <CheckCircle2Icon className="size-4 text-muted-foreground" />
            Completed Today
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {completedToday.length ? (
            completedToday.map((t) => (
              <p key={t.id} className="text-sm text-muted-foreground">
                {t.title}
              </p>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">No tasks completed yet today.</p>
          )}
        </CardContent>
      </Card>

      <Card className="shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Completed This Week</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-semibold tabular-nums">{completedWeek.length}</p>
          <p className="mt-1 text-sm text-muted-foreground">Tasks closed in the last 7 days</p>
        </CardContent>
      </Card>

      <Card className="shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <HistoryIcon className="size-4 text-muted-foreground" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {recent.map((t) => (
            <div key={t.id} className="text-sm">
              <p className="font-medium leading-snug">{t.title}</p>
              <p className="text-xs text-muted-foreground">
                {t.status} · {t.updatedAt}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
