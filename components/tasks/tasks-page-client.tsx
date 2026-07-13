"use client"

import * as React from "react"

import { AddTaskDialog } from "@/components/tasks/add-task-dialog"
import { AISuggestions } from "@/components/tasks/ai-suggestions"
import { ScheduleFollowUpDialog } from "@/components/tasks/schedule-followup-dialog"
import { TaskDetailSheet } from "@/components/tasks/task-detail-sheet"
import { TasksHeader } from "@/components/tasks/tasks-header"
import { TasksStats } from "@/components/tasks/tasks-stats"
import { TasksTable } from "@/components/tasks/tasks-table"
import { defaultTasks } from "@/lib/data/tasks"
import type { Task } from "@/lib/types/task"

const STORAGE_KEY = "toto-crm-tasks"

function load(): Task[] {
  if (typeof window === "undefined") return defaultTasks
  try {
    const s = window.localStorage.getItem(STORAGE_KEY)
    if (!s) return defaultTasks
    const p = JSON.parse(s) as Task[]
    return p.length ? p : defaultTasks
  } catch {
    return defaultTasks
  }
}

export function TasksPageClient() {
  const [tasks, setTasks] = React.useState(defaultTasks)
  const [selectedTask, setSelectedTask] = React.useState<Task | null>(null)
  const [sheetOpen, setSheetOpen] = React.useState(false)
  const [addOpen, setAddOpen] = React.useState(false)
  const [followUpOpen, setFollowUpOpen] = React.useState(false)
  const [editTask, setEditTask] = React.useState<Task | null>(null)
  const [hydrated, setHydrated] = React.useState(false)

  React.useEffect(() => {
    setTasks(load())
    setHydrated(true)
  }, [])

  React.useEffect(() => {
    if (hydrated) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    }
  }, [tasks, hydrated])

  function handleComplete(task: Task) {
    setTasks((current) =>
      current.map((t) =>
        t.id === task.id
          ? {
              ...t,
              status: "Completed",
              updatedAt: new Date().toISOString().split("T")[0],
            }
          : t
      )
    )
    if (selectedTask?.id === task.id) {
      setSelectedTask((current) =>
        current ? { ...current, status: "Completed" } : null
      )
    }
  }

  function handleSelect(task: Task) {
    setSelectedTask(task)
    setSheetOpen(true)
  }

  function handleEdit(task: Task) {
    setSheetOpen(false)
    setEditTask(task)
    setAddOpen(true)
  }

  if (!hydrated) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
        <div className="h-14 animate-pulse rounded-xl bg-muted/60" />
        <div className="grid grid-cols-3 gap-3 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-16 animate-pulse rounded-xl bg-muted/60" />
          ))}
        </div>
        <div className="h-96 animate-pulse rounded-xl bg-muted/60" />
      </div>
    )
  }

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-4 overflow-x-hidden p-4 md:p-6">
      <TasksHeader
        onNewTask={() => setAddOpen(true)}
        onScheduleFollowUp={() => setFollowUpOpen(true)}
      />

      <TasksStats tasks={tasks} />

      <AISuggestions />

      <TasksTable
        tasks={tasks}
        selectedId={selectedTask?.id}
        onSelect={handleSelect}
        onComplete={handleComplete}
      />

      <TaskDetailSheet
        task={selectedTask}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        onComplete={handleComplete}
        onEdit={handleEdit}
      />

      <AddTaskDialog
        open={addOpen}
        onOpenChange={(open) => {
          setAddOpen(open)
          if (!open) setEditTask(null)
        }}
        existingTasks={tasks}
        onAdd={setTasks}
        title={editTask ? "Edit task" : "Create task"}
        editingTaskId={editTask?.id}
        initial={
          editTask
            ? {
                title: editTask.title,
                description: editTask.description,
                organizationId: editTask.organizationId ?? "",
                opportunityId: editTask.opportunityId ?? "",
                priority: editTask.priority,
                status: editTask.status,
                taskType: editTask.taskType,
                dueDate: editTask.dueDate,
                assignedTo: editTask.assignedTo,
                tags: editTask.tags.join(", "),
              }
            : undefined
        }
      />

      <ScheduleFollowUpDialog
        open={followUpOpen}
        onOpenChange={setFollowUpOpen}
        existingTasks={tasks}
        onAdd={setTasks}
      />
    </div>
  )
}
