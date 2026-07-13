"use client"

import * as React from "react"
import { toast } from "sonner"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { loadAllOrganizations } from "@/lib/data/organization-detail"
import { assignTaskIds } from "@/lib/data/tasks"
import type { Organization } from "@/lib/types/organization"
import { taskPriorities, type Task } from "@/lib/types/task"

const schema = z.object({
  contactName: z.string().min(1, "Contact name is required"),
  organizationId: z.string().min(1, "Organization is required"),
  dueDate: z.string().min(1, "Due date is required"),
  nextAction: z.string().min(1, "Next action is required"),
  priority: z.enum(taskPriorities),
  lastInteraction: z.string().optional(),
})

type ScheduleFollowUpDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  existingTasks: Task[]
  onAdd: (tasks: Task[]) => void
}

function formatDueLabel(isoDate: string) {
  const today = new Date().toISOString().split("T")[0]
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const tomorrowStr = tomorrow.toISOString().split("T")[0]
  if (isoDate === today) return "Today"
  if (isoDate === tomorrowStr) return "Tomorrow"
  return new Date(`${isoDate}T12:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

export function ScheduleFollowUpDialog({
  open,
  onOpenChange,
  existingTasks,
  onAdd,
}: ScheduleFollowUpDialogProps) {
  const [contactName, setContactName] = React.useState("")
  const [organizationId, setOrganizationId] = React.useState("")
  const [dueDate, setDueDate] = React.useState("")
  const [nextAction, setNextAction] = React.useState("")
  const [lastInteraction, setLastInteraction] = React.useState("")
  const [priority, setPriority] = React.useState<(typeof taskPriorities)[number]>("Medium")
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [organizations, setOrganizations] = React.useState<Organization[]>([])

  React.useEffect(() => {
    if (open) {
      setOrganizations(loadAllOrganizations())
      setContactName("")
      setOrganizationId("")
      setDueDate("")
      setNextAction("")
      setLastInteraction("")
      setPriority("Medium")
      setErrors({})
    }
  }, [open])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const parsed = schema.safeParse({
      contactName,
      organizationId,
      dueDate,
      nextAction,
      priority,
      lastInteraction,
    })

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {}
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0])
        if (!fieldErrors[key]) fieldErrors[key] = issue.message
      }
      setErrors(fieldErrors)
      return
    }

    const data = parsed.data
    const org = organizations.find((o) => o.id === data.organizationId)
    if (!org) {
      setErrors({ organizationId: "Select a valid organization" })
      return
    }

    const today = new Date().toISOString().split("T")[0]
    const newTask = assignTaskIds(
      [
        {
          title: `Follow up with ${data.contactName}`,
          description: data.nextAction,
          contactName: data.contactName,
          organizationId: org.id,
          organization: org.name,
          priority: data.priority,
          dueDate: data.dueDate,
          dueDateLabel: formatDueLabel(data.dueDate),
          owner: "Steven",
          status: "Pending",
          taskType: "Follow-up",
          createdBy: "Steven",
          assignedTo: "Steven",
          tags: ["Follow-up"],
          isFollowUp: true,
          lastInteraction: data.lastInteraction || "—",
          nextAction: data.nextAction,
          createdAt: today,
          updatedAt: today,
          checklist: [],
          notes: [],
        },
      ],
      existingTasks
    )[0]

    onAdd([newTask, ...existingTasks])
    toast.success(`Follow-up scheduled with ${data.contactName}`)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Schedule follow-up</DialogTitle>
          <DialogDescription>
            Plan the next touchpoint with a contact or organization.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="space-y-2">
            <Label htmlFor="fu-contact">Contact</Label>
            <Input
              id="fu-contact"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="John Smith"
            />
            {errors.contactName ? (
              <p className="text-xs text-destructive">{errors.contactName}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="fu-org">Organization</Label>
            <Select
              value={organizationId || "none"}
              onValueChange={(v) => setOrganizationId(v === "none" ? "" : (v ?? ""))}
            >
              <SelectTrigger id="fu-org"><SelectValue placeholder="Select organization" /></SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="none" disabled>Select organization</SelectItem>
                  {organizations.map((org) => (
                    <SelectItem key={org.id} value={org.id}>{org.name}</SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            {errors.organizationId ? (
              <p className="text-xs text-destructive">{errors.organizationId}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="fu-last">Last Interaction</Label>
            <Input
              id="fu-last"
              value={lastInteraction}
              onChange={(e) => setLastInteraction(e.target.value)}
              placeholder="12 days ago"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="fu-action">Next Action</Label>
            <Input
              id="fu-action"
              value={nextAction}
              onChange={(e) => setNextAction(e.target.value)}
              placeholder="Send proposal reminder"
            />
            {errors.nextAction ? (
              <p className="text-xs text-destructive">{errors.nextAction}</p>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="fu-priority">Priority</Label>
              <Select value={priority} onValueChange={(v) => v && setPriority(v as typeof priority)}>
                <SelectTrigger id="fu-priority"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {taskPriorities.map((p) => (
                      <SelectItem key={p} value={p}>{p}</SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="fu-due">Due Date</Label>
              <Input
                id="fu-due"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
              {errors.dueDate ? (
                <p className="text-xs text-destructive">{errors.dueDate}</p>
              ) : null}
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Schedule follow-up</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
