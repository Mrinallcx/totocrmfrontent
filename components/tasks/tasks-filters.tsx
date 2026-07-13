"use client"

import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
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
import {
  defaultTaskFilters,
  taskSortOptions,
  taskStatuses,
  taskPriorities,
  taskTypes,
  type TaskFilters,
  type TaskSortOption,
} from "@/lib/types/task"
import { ListFilterIcon, RotateCcwIcon, SearchIcon, XIcon } from "lucide-react"

const filterLabels: Partial<Record<keyof TaskFilters, string>> = {
  status: "Status",
  priority: "Priority",
  owner: "Owner",
  contact: "Contact",
  organization: "Organization",
  opportunity: "Opportunity",
  taskType: "Task Type",
  dueDate: "Due Date",
  tags: "Tags",
}

const dueDateOptions = ["Today", "This Week", "Overdue"]

function FilterField({
  id,
  label,
  value,
  onValueChange,
  options,
}: {
  id: string
  label: string
  value: string
  onValueChange: (v: string | null) => void
  options: readonly string[] | string[]
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger id={id} className="w-full">
          <SelectValue placeholder="All" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="all">All</SelectItem>
            {options.map((o) => (
              <SelectItem key={o} value={o}>
                {o}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}

export function TasksFilters({
  filters,
  sort,
  onChange,
  onSortChange,
  owners,
  contacts,
  organizations,
  opportunities,
  tags,
  endActions,
  compact = false,
  dialogOpen,
  onDialogOpenChange,
}: {
  filters: TaskFilters
  sort: TaskSortOption
  onChange: (f: TaskFilters) => void
  onSortChange: (s: TaskSortOption) => void
  owners: string[]
  contacts: string[]
  organizations: string[]
  opportunities: string[]
  tags: string[]
  endActions?: React.ReactNode
  compact?: boolean
  dialogOpen?: boolean
  onDialogOpenChange?: (open: boolean) => void
}) {
  const [internalOpen, setInternalOpen] = React.useState(false)
  const open = dialogOpen ?? internalOpen
  const setOpen = onDialogOpenChange ?? setInternalOpen
  const [draft, setDraft] = React.useState(filters)
  const activeCount = Object.keys(filterLabels).filter(
    (k) => filters[k as keyof TaskFilters] !== "all"
  ).length

  React.useEffect(() => {
    if (open) setDraft(filters)
  }, [open, filters])

  function apply() {
    onChange({ ...filters, ...draft })
    setOpen(false)
  }

  function reset() {
    onChange(defaultTaskFilters)
    setDraft(defaultTaskFilters)
    setOpen(false)
  }

  const chips = (Object.keys(filterLabels) as (keyof TaskFilters)[]).filter(
    (k) => filters[k] !== "all"
  )

  return (
    <div className={compact ? "contents" : "space-y-2"}>
      {!compact ? (
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-[12rem] flex-1">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={filters.search}
              onChange={(e) => onChange({ ...filters, search: e.target.value })}
              placeholder="Search task, contact, organization..."
              className="h-8 pl-9"
            />
          </div>

          <Select
            value={sort}
            onValueChange={(v) => v && onSortChange(v as TaskSortOption)}
          >
            <SelectTrigger className="h-8 w-[10rem]">
              <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {taskSortOptions.map((o) => (
                  <SelectItem key={o} value={o}>
                    {o}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
            <ListFilterIcon data-icon="inline-start" />
            Filters
            {activeCount > 0 ? (
              <Badge variant="secondary" className="ml-1">
                {activeCount}
              </Badge>
            ) : null}
          </Button>

          {endActions}
        </div>
      ) : null}

      {chips.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2">
          {chips.map((key) => (
            <Badge key={key} variant="outline" className="gap-1 pr-1">
              {filterLabels[key]}: {filters[key]}
              <button
                type="button"
                className="rounded-sm p-0.5 hover:bg-muted"
                onClick={() => onChange({ ...filters, [key]: "all" })}
              >
                <XIcon className="size-3" />
              </button>
            </Badge>
          ))}
          <Button variant="ghost" size="sm" onClick={reset}>
            <RotateCcwIcon data-icon="inline-start" />
            Clear all
          </Button>
        </div>
      ) : null}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Filter tasks</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 sm:grid-cols-2">
            <FilterField
              id="f-status"
              label="Status"
              value={draft.status}
              onValueChange={(v) => setDraft({ ...draft, status: v ?? "all" })}
              options={taskStatuses}
            />
            <FilterField
              id="f-priority"
              label="Priority"
              value={draft.priority}
              onValueChange={(v) => setDraft({ ...draft, priority: v ?? "all" })}
              options={taskPriorities}
            />
            <FilterField
              id="f-owner"
              label="Owner"
              value={draft.owner}
              onValueChange={(v) => setDraft({ ...draft, owner: v ?? "all" })}
              options={owners}
            />
            <FilterField
              id="f-contact"
              label="Contact"
              value={draft.contact}
              onValueChange={(v) => setDraft({ ...draft, contact: v ?? "all" })}
              options={contacts}
            />
            <FilterField
              id="f-organization"
              label="Organization"
              value={draft.organization}
              onValueChange={(v) =>
                setDraft({ ...draft, organization: v ?? "all" })
              }
              options={organizations}
            />
            <FilterField
              id="f-opportunity"
              label="Opportunity"
              value={draft.opportunity}
              onValueChange={(v) =>
                setDraft({ ...draft, opportunity: v ?? "all" })
              }
              options={opportunities}
            />
            <FilterField
              id="f-taskType"
              label="Task Type"
              value={draft.taskType}
              onValueChange={(v) => setDraft({ ...draft, taskType: v ?? "all" })}
              options={taskTypes}
            />
            <FilterField
              id="f-dueDate"
              label="Due Date"
              value={draft.dueDate}
              onValueChange={(v) => setDraft({ ...draft, dueDate: v ?? "all" })}
              options={dueDateOptions}
            />
            <FilterField
              id="f-tags"
              label="Tags"
              value={draft.tags}
              onValueChange={(v) => setDraft({ ...draft, tags: v ?? "all" })}
              options={tags}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={reset}>
              Reset
            </Button>
            <Button onClick={apply}>Apply filters</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
