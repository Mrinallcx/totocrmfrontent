import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { TaskPriority, TaskStatus } from "@/lib/types/task"

const priorityStyles: Record<TaskPriority, string> = {
  High: "border-rose-200 bg-rose-50 text-rose-700",
  Medium: "border-amber-200 bg-amber-50 text-amber-700",
  Low: "border-slate-200 bg-slate-50 text-slate-600",
}

const statusStyles: Record<TaskStatus, string> = {
  Pending: "border-blue-200 bg-blue-50 text-blue-700",
  "In Progress": "border-violet-200 bg-violet-50 text-violet-700",
  Waiting: "border-amber-200 bg-amber-50 text-amber-700",
  Completed: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Cancelled: "border-slate-200 bg-slate-50 text-slate-500",
}

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  return (
    <Badge variant="outline" className={cn("font-normal", priorityStyles[priority])}>
      {priority}
    </Badge>
  )
}

export function StatusBadge({ status }: { status: TaskStatus }) {
  return (
    <Badge variant="outline" className={cn("font-normal", statusStyles[status])}>
      {status}
    </Badge>
  )
}
