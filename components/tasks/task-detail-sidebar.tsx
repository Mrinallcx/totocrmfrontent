"use client"

import Link from "next/link"
import { toast } from "sonner"

import { PriorityBadge, StatusBadge } from "@/components/tasks/task-badges"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import type { Task } from "@/lib/types/task"
import {
  CalendarIcon,
  CheckIcon,
  FileIcon,
  PencilIcon,
} from "lucide-react"

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium">{value}</span>
    </div>
  )
}

export function TaskDetailSidebar({
  task,
  onComplete,
  onEdit,
}: {
  task: Task | null
  onComplete: (task: Task) => void
  onEdit: (task: Task) => void
}) {
  if (!task) {
    return (
      <Card className="shadow-none">
        <CardContent className="flex min-h-48 items-center justify-center pt-6 text-sm text-muted-foreground">
          Select a task to view details
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="shadow-none">
      <CardHeader className="pb-3">
        <CardTitle className="text-base leading-snug">{task.title}</CardTitle>
        <div className="flex flex-wrap gap-2">
          <PriorityBadge priority={task.priority} />
          <StatusBadge status={task.status} />
          <Badge variant="outline">{task.taskType}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {task.description}
        </p>

        <div className="space-y-2.5">
          <InfoRow label="Due Date" value={task.dueDateLabel} />
          <InfoRow label="Created By" value={task.createdBy} />
          <InfoRow label="Assigned To" value={task.assignedTo} />
          {task.contactName ? (
            <InfoRow
              label="Related Contact"
              value={
                task.contactId ? (
                  <Link
                    href={`/contacts/${task.contactId}`}
                    className="text-primary hover:underline"
                  >
                    {task.contactName}
                  </Link>
                ) : (
                  task.contactName
                )
              }
            />
          ) : null}
          <InfoRow label="Organization" value={task.organization} />
          {task.opportunityName ? (
            <InfoRow
              label="Opportunity"
              value={
                task.opportunityId ? (
                  <Link
                    href={`/opportunities/${task.opportunityId}`}
                    className="text-primary hover:underline"
                  >
                    {task.opportunityName}
                  </Link>
                ) : (
                  task.opportunityName
                )
              }
            />
          ) : null}
        </div>

        {task.checklist.length > 0 ? (
          <>
            <Separator />
            <div className="space-y-2">
              <p className="text-sm font-medium">Checklist</p>
              {task.checklist.map((item) => (
                <label
                  key={item.id}
                  className="flex items-center gap-2 text-sm"
                >
                  <Checkbox checked={item.done} disabled />
                  <span className={item.done ? "text-muted-foreground line-through" : ""}>
                    {item.label}
                  </span>
                </label>
              ))}
            </div>
          </>
        ) : null}

        {task.notes.length > 0 ? (
          <>
            <Separator />
            <div className="space-y-2">
              <p className="text-sm font-medium">Notes</p>
              {task.notes.map((note) => (
                <div key={note.id} className="rounded-lg border px-3 py-2 text-sm">
                  <p className="text-muted-foreground">{note.content}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{note.date}</p>
                </div>
              ))}
            </div>
          </>
        ) : null}

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <FileIcon className="size-3.5" />
          No attachments
        </div>

        <div className="grid gap-2 pt-1">
          <Button size="sm" onClick={() => onComplete(task)}>
            <CheckIcon data-icon="inline-start" />
            Complete
          </Button>
          <Button size="sm" variant="outline" onClick={() => onEdit(task)}>
            <PencilIcon data-icon="inline-start" />
            Edit
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.message("Reschedule task")}
          >
            <CalendarIcon data-icon="inline-start" />
            Reschedule
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
