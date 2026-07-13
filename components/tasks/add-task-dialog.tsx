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
import { defaultOpportunities } from "@/lib/data/opportunities"
import type { Organization } from "@/lib/types/organization"
import {
  taskPriorities,
  taskStatuses,
  taskTypes,
  type Task,
  type TaskPriority,
  type TaskStatus,
  type TaskType,
} from "@/lib/types/task"

const owners = ["Steven", "Monty", "Mrinal", "Alex", "Nina"]

const schema = z.object({
  title: z.string().min(1, "Task name is required"),
  description: z.string().optional(),
  organizationId: z.string().min(1, "Organization is required"),
  opportunityId: z.string().optional(),
  priority: z.enum(taskPriorities),
  status: z.enum(taskStatuses),
  taskType: z.enum(taskTypes),
  dueDate: z.string().min(1, "Due date is required"),
  assignedTo: z.string().min(1, "Assignee is required"),
  tags: z.string().optional(),
})

type FormState = {
  title: string
  description: string
  organizationId: string
  opportunityId: string
  priority: TaskPriority
  status: TaskStatus
  taskType: TaskType
  dueDate: string
  assignedTo: string
  tags: string
}

const defaultForm: FormState = {
  title: "",
  description: "",
  organizationId: "",
  opportunityId: "",
  priority: "Medium",
  status: "Pending",
  taskType: "Internal Task",
  dueDate: "",
  assignedTo: "Steven",
  tags: "",
}

type AddTaskDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  existingTasks: Task[]
  onAdd: (tasks: Task[]) => void
  initial?: Partial<FormState>
  editingTaskId?: string
  title?: string
}

function FormField({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label}
        {required ? <span className="text-destructive"> *</span> : null}
      </Label>
      {children}
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  )
}

function formatDueLabel(isoDate: string) {
  const today = new Date().toISOString().split("T")[0]
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const tomorrowStr = tomorrow.toISOString().split("T")[0]
  if (isoDate === today) return "Today"
  if (isoDate === tomorrowStr) return "Tomorrow"
  const date = new Date(`${isoDate}T12:00:00`)
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

export function AddTaskDialog({
  open,
  onOpenChange,
  existingTasks,
  onAdd,
  initial,
  editingTaskId,
  title = "Create task",
}: AddTaskDialogProps) {
  const [form, setForm] = React.useState<FormState>({ ...defaultForm, ...initial })
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [organizations, setOrganizations] = React.useState<Organization[]>([])

  React.useEffect(() => {
    if (open) {
      setOrganizations(loadAllOrganizations())
      setForm({ ...defaultForm, ...initial })
      setErrors({})
    }
  }, [open, initial])

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((c) => ({ ...c, [key]: value }))
    setErrors((c) => {
      const next = { ...c }
      delete next[key]
      return next
    })
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const parsed = schema.safeParse(form)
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

    const opp = data.opportunityId
      ? defaultOpportunities.find((o) => o.id === data.opportunityId)
      : undefined

    const tags = data.tags
      ? data.tags.split(",").map((t) => t.trim()).filter(Boolean)
      : []

    const today = new Date().toISOString().split("T")[0]

    if (editingTaskId) {
      const updated = existingTasks.map((task) =>
        task.id === editingTaskId
          ? {
              ...task,
              title: data.title.trim(),
              description: data.description?.trim() || "",
              organizationId: org.id,
              organization: org.name,
              opportunityId: opp?.id,
              opportunityName: opp?.name,
              priority: data.priority,
              dueDate: data.dueDate,
              dueDateLabel: formatDueLabel(data.dueDate),
              owner: data.assignedTo,
              status: data.status,
              taskType: data.taskType,
              assignedTo: data.assignedTo,
              tags,
              isFollowUp: data.taskType === "Follow-up",
              updatedAt: today,
            }
          : task
      )
      onAdd(updated)
      toast.success("Task updated")
      onOpenChange(false)
      return
    }

    const newTask = assignTaskIds(
      [
        {
          title: data.title.trim(),
          description: data.description?.trim() || "",
          organizationId: org.id,
          organization: org.name,
          opportunityId: opp?.id,
          opportunityName: opp?.name,
          priority: data.priority,
          dueDate: data.dueDate,
          dueDateLabel: formatDueLabel(data.dueDate),
          owner: data.assignedTo,
          status: data.status,
          taskType: data.taskType,
          createdBy: "Steven",
          assignedTo: data.assignedTo,
          tags,
          isFollowUp: data.taskType === "Follow-up",
          createdAt: today,
          updatedAt: today,
          checklist: [],
          notes: [],
        },
      ],
      existingTasks
    )[0]

    onAdd([newTask, ...existingTasks])
    toast.success(`${newTask.title} created`)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[90vh] flex-col gap-0 overflow-hidden sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            Add a task to your pipeline workflow. Required fields are marked with *
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="grid max-h-[60vh] gap-4 overflow-y-auto py-4 sm:grid-cols-2">
            <FormField id="title" label="Task Name" required error={errors.title}>
              <Input
                id="title"
                value={form.title}
                onChange={(e) => update("title", e.target.value)}
                placeholder="Follow up with BlackRock regarding SAFE agreement"
              />
            </FormField>

            <FormField id="taskType" label="Task Type" required error={errors.taskType}>
              <Select
                value={form.taskType}
                onValueChange={(v) => update("taskType", (v ?? "Internal Task") as TaskType)}
              >
                <SelectTrigger id="taskType"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {taskTypes.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormField>

            <div className="sm:col-span-2">
              <FormField id="description" label="Description" error={errors.description}>
                <textarea
                  id="description"
                  value={form.description}
                  onChange={(e) => update("description", e.target.value)}
                  placeholder="Add context for this task..."
                  className="min-h-20 w-full rounded-xl border bg-background px-3 py-2 text-sm ring-1 ring-foreground/10 outline-none"
                />
              </FormField>
            </div>

            <FormField id="organizationId" label="Organization" required error={errors.organizationId}>
              <Select
                value={form.organizationId || "none"}
                onValueChange={(v) => update("organizationId", v === "none" ? "" : (v ?? ""))}
              >
                <SelectTrigger id="organizationId"><SelectValue placeholder="Select organization" /></SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="none" disabled>Select organization</SelectItem>
                    {organizations.map((org) => (
                      <SelectItem key={org.id} value={org.id}>{org.name}</SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormField>

            <FormField id="opportunityId" label="Related Opportunity" error={errors.opportunityId}>
              <Select
                value={form.opportunityId || "none"}
                onValueChange={(v) => update("opportunityId", v === "none" ? "" : (v ?? ""))}
              >
                <SelectTrigger id="opportunityId"><SelectValue placeholder="Optional" /></SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="none">None</SelectItem>
                    {defaultOpportunities.slice(0, 15).map((opp) => (
                      <SelectItem key={opp.id} value={opp.id}>{opp.name}</SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormField>

            <FormField id="priority" label="Priority" required error={errors.priority}>
              <Select value={form.priority} onValueChange={(v) => update("priority", (v ?? "Medium") as TaskPriority)}>
                <SelectTrigger id="priority"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {taskPriorities.map((p) => (
                      <SelectItem key={p} value={p}>{p}</SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormField>

            <FormField id="status" label="Status" required error={errors.status}>
              <Select value={form.status} onValueChange={(v) => update("status", (v ?? "Pending") as TaskStatus)}>
                <SelectTrigger id="status"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {taskStatuses.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormField>

            <FormField id="dueDate" label="Due Date" required error={errors.dueDate}>
              <Input id="dueDate" type="date" value={form.dueDate} onChange={(e) => update("dueDate", e.target.value)} />
            </FormField>

            <FormField id="assignedTo" label="Assigned To" required error={errors.assignedTo}>
              <Select value={form.assignedTo} onValueChange={(v) => update("assignedTo", v ?? "Steven")}>
                <SelectTrigger id="assignedTo"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {owners.map((o) => (
                      <SelectItem key={o} value={o}>{o}</SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormField>

            <FormField id="tags" label="Tags" error={errors.tags}>
              <Input id="tags" value={form.tags} onChange={(e) => update("tags", e.target.value)} placeholder="Legal, Follow-up" />
            </FormField>
          </div>
          <DialogFooter className="border-t pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit">{editingTaskId ? "Save changes" : "Create task"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
