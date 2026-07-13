"use client"

import Link from "next/link"
import { toast } from "sonner"

import { PriorityBadge, StatusBadge } from "@/components/tasks/task-badges"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import type { Task } from "@/lib/types/task"
import { CalendarIcon, CheckIcon, PencilIcon } from "lucide-react"

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 text-sm">
      <span className="shrink-0 text-muted-foreground">{label}</span>
      <span className="text-right font-medium">{value}</span>
    </div>
  )
}

export function TaskDetailSheet({
  task,
  open,
  onOpenChange,
  onComplete,
  onEdit,
}: {
  task: Task | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onComplete: (task: Task) => void
  onEdit: (task: Task) => void
}) {
  if (!task) return null

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b px-4 py-4">
          <SheetTitle className="pr-8 text-left leading-snug">{task.title}</SheetTitle>
          <div className="flex flex-wrap gap-1.5 pt-1">
            <PriorityBadge priority={task.priority} />
            <StatusBadge status={task.status} />
            <Badge variant="outline">{task.taskType}</Badge>
          </div>
        </SheetHeader>

        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
          {task.description ? (
            <p className="text-sm leading-relaxed text-muted-foreground">
              {task.description}
            </p>
          ) : null}

          <div className="space-y-2.5 rounded-lg border p-3">
            <InfoRow label="Due" value={task.dueDateLabel} />
            <InfoRow label="Owner" value={task.assignedTo} />
            <InfoRow label="Organization" value={task.organization} />
            {task.contactName ? (
              <InfoRow
                label="Contact"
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
            <div className="space-y-2">
              <p className="text-sm font-medium">Checklist</p>
              {task.checklist.map((item) => (
                <label key={item.id} className="flex items-center gap-2 text-sm">
                  <Checkbox checked={item.done} disabled />
                  <span className={item.done ? "text-muted-foreground line-through" : ""}>
                    {item.label}
                  </span>
                </label>
              ))}
            </div>
          ) : null}

          {task.notes.length > 0 ? (
            <>
              <Separator />
              <div className="space-y-2">
                <p className="text-sm font-medium">Notes</p>
                {task.notes.map((note) => (
                  <div key={note.id} className="rounded-lg border px-3 py-2 text-sm">
                    <p className="text-muted-foreground">{note.content}</p>
                  </div>
                ))}
              </div>
            </>
          ) : null}
        </div>

        <SheetFooter className="flex-row border-t px-4 py-3">
          <Button size="sm" className="flex-1" onClick={() => onComplete(task)}>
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
            <CalendarIcon />
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
