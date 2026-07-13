"use client"

import * as React from "react"
import Link from "next/link"
import { toast } from "sonner"
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table"

import { PriorityBadge, StatusBadge } from "@/components/tasks/task-badges"
import { TaskSearchInput } from "@/components/tasks/task-search-input"
import { TasksFilters } from "@/components/tasks/tasks-filters"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { getTaskFilterOptions } from "@/lib/data/tasks"
import { cn } from "@/lib/utils"
import {
  defaultTaskFilters,
  filterTasks,
  filterTasksByTab,
  sortTasks,
  taskSortOptions,
  taskTabs,
  type Task,
  type TaskFilters,
  type TaskSortOption,
  type TaskTab,
} from "@/lib/types/task"
import {
  CalendarDaysIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  EllipsisVerticalIcon,
  LayoutListIcon,
  ListFilterIcon,
} from "lucide-react"

const tabLabels: Record<TaskTab, string> = {
  all: "All",
  today: "Today",
  upcoming: "Upcoming",
  overdue: "Overdue",
  completed: "Completed",
  "follow-ups": "Follow-ups",
}

function createColumns(
  onSelect: (task: Task) => void,
  onComplete: (task: Task) => void
): ColumnDef<Task>[] {
  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={
            table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
          }
          onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(v) => row.toggleSelected(!!v)}
          onClick={(e) => e.stopPropagation()}
        />
      ),
      enableSorting: false,
    },
    {
      accessorKey: "title",
      header: "Task",
      cell: ({ row }) => {
        const t = row.original
        const meta = [t.contactName, t.organization].filter(Boolean).join(" · ")
        return (
          <div className="min-w-[14rem] max-w-[24rem]">
            <p className="font-medium leading-snug">{t.title}</p>
            <p className="truncate text-xs text-muted-foreground">
              {meta || t.taskType}
              {t.opportunityName ? ` · ${t.opportunityName}` : ""}
            </p>
          </div>
        )
      },
    },
    {
      accessorKey: "dueDateLabel",
      header: "Due",
      cell: ({ row }) => {
        const overdue =
          row.original.dueDate < new Date().toISOString().split("T")[0] &&
          row.original.status !== "Completed" &&
          row.original.status !== "Cancelled"
        return (
          <span className={cn("text-sm", overdue && "font-medium text-rose-600")}>
            {row.original.dueDateLabel}
          </span>
        )
      },
    },
    {
      accessorKey: "priority",
      header: "Priority",
      cell: ({ row }) => <PriorityBadge priority={row.original.priority} />,
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <StatusBadge status={row.original.status} />,
    },
    {
      accessorKey: "owner",
      header: "Owner",
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">{row.original.owner}</span>
      ),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={(e) => e.stopPropagation()}
              />
            }
          >
            <EllipsisVerticalIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onComplete(row.original)}>
              Mark Complete
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onSelect(row.original)}>
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => toast.message("Rescheduled")}>
              Reschedule
            </DropdownMenuItem>
            {row.original.contactId ? (
              <DropdownMenuItem
                render={<Link href={`/contacts/${row.original.contactId}`} />}
              >
                Open Contact
              </DropdownMenuItem>
            ) : null}
            {row.original.opportunityId ? (
              <DropdownMenuItem
                render={
                  <Link href={`/opportunities/${row.original.opportunityId}`} />
                }
              >
                Open Opportunity
              </DropdownMenuItem>
            ) : null}
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={() => toast.message("Task deleted")}
            >
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
      enableSorting: false,
    },
  ]
}

export function TasksTable({
  tasks,
  selectedId,
  onSelect,
  onComplete,
}: {
  tasks: Task[]
  selectedId?: string
  onSelect: (task: Task) => void
  onComplete: (task: Task) => void
}) {
  const [tab, setTab] = React.useState<TaskTab>("all")
  const [view, setView] = React.useState<"list" | "calendar">("list")
  const [filters, setFilters] = React.useState<TaskFilters>(defaultTaskFilters)
  const [sort, setSort] = React.useState<TaskSortOption>("Due Today")
  const [rowSelection, setRowSelection] = React.useState({})

  const options = React.useMemo(() => getTaskFilterOptions(tasks), [tasks])

  const filtered = React.useMemo(() => {
    const byTab = filterTasksByTab(tasks, tab)
    const byFilters = filterTasks(byTab, filters)
    return sortTasks(byFilters, sort)
  }, [tasks, tab, filters, sort])

  const tabCounts = React.useMemo(() => {
    return Object.fromEntries(
      taskTabs.map((t) => [t, filterTasksByTab(tasks, t).length])
    ) as Record<TaskTab, number>
  }, [tasks])

  const activeFilterCount = Object.entries(filters).filter(
    ([key, value]) => key !== "search" && value !== "all"
  ).length

  const [filterOpen, setFilterOpen] = React.useState(false)

  const columns = React.useMemo(
    () => createColumns(onSelect, onComplete),
    [onSelect, onComplete]
  )

  const table = useReactTable({
    data: filtered,
    columns,
    state: { rowSelection },
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } },
  })

  return (
    <Card className="shadow-none">
      <CardHeader className="space-y-2 border-b px-4 py-3">
        <Tabs
          value={tab}
          onValueChange={(v) => v && setTab(v as TaskTab)}
          className="gap-2"
        >
          <div className="flex flex-col gap-2 xl:flex-row xl:items-center">
            <div className="flex h-8 min-w-0 items-center gap-2 overflow-hidden xl:max-w-[42%]">
              <div className="min-w-0 overflow-x-auto overflow-y-hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <TabsList
                variant="line"
                className="h-8 w-max shrink-0 rounded-none bg-transparent p-0"
              >
                {taskTabs.map((t) => (
                  <TabsTrigger
                    key={t}
                    value={t}
                    className="h-8 flex-none gap-1.5 px-2 text-xs data-active:after:opacity-100 sm:px-2.5 sm:text-sm"
                  >
                    {tabLabels[t]}
                    <Badge
                      variant="secondary"
                      className="h-4 min-w-4 px-1 text-[10px] leading-none tabular-nums"
                    >
                      {tabCounts[t]}
                    </Badge>
                  </TabsTrigger>
                ))}
              </TabsList>
              </div>
            </div>

            <Separator
              orientation="vertical"
              className="hidden h-8 shrink-0 self-center xl:block"
            />

            <div className="flex h-8 min-w-0 flex-1 items-center gap-2">
              <TaskSearchInput
                value={filters.search}
                onChange={(search) => setFilters({ ...filters, search })}
                className="min-w-0 flex-1"
              />

              <Select
                value={sort}
                onValueChange={(v) => v && setSort(v as TaskSortOption)}
              >
                <SelectTrigger className="h-8 w-[8.5rem] shrink-0">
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

              <Button
                variant="outline"
                size="sm"
                className="h-8 shrink-0 px-2.5"
                onClick={() => setFilterOpen(true)}
              >
                <ListFilterIcon className="size-3.5" />
                <span className="hidden sm:inline">Filters</span>
                {activeFilterCount > 0 ? (
                  <Badge variant="secondary" className="ml-1 h-4 min-w-4 px-1 text-[10px]">
                    {activeFilterCount}
                  </Badge>
                ) : null}
              </Button>

              <ToggleGroup
                value={[view]}
                onValueChange={(v) => v[0] && setView(v[0] as "list" | "calendar")}
                variant="outline"
                size="sm"
                spacing={0}
                className="h-8 shrink-0"
              >
                <ToggleGroupItem value="list" aria-label="List view" className="size-8 px-0">
                  <LayoutListIcon className="size-3.5" />
                </ToggleGroupItem>
                <ToggleGroupItem value="calendar" aria-label="Calendar view" className="size-8 px-0">
                  <CalendarDaysIcon className="size-3.5" />
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
          </div>

          <TasksFilters
            compact
            filters={filters}
            sort={sort}
            onChange={setFilters}
            onSortChange={setSort}
            owners={options.owners}
            contacts={options.contacts}
            organizations={options.organizations}
            opportunities={options.opportunities}
            tags={options.tags}
            dialogOpen={filterOpen}
            onDialogOpenChange={setFilterOpen}
          />
        </Tabs>
      </CardHeader>

      <CardContent className="p-0">
        {view === "calendar" ? (
          <div className="p-4">
            <div className="grid grid-cols-7 gap-2">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => {
                const dayTasks = filtered.filter((_, idx) => idx % 7 === i).slice(0, 2)
                return (
                  <div key={day} className="min-h-24 rounded-lg border p-2">
                    <p className="text-xs font-medium text-muted-foreground">{day}</p>
                    <div className="mt-1.5 space-y-1">
                      {dayTasks.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => onSelect(t)}
                          className="block w-full truncate rounded-md bg-muted/50 px-1.5 py-1 text-left text-xs hover:bg-muted"
                        >
                          {t.title}
                        </button>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((hg) => (
                <TableRow key={hg.id}>
                  {hg.headers.map((h) => (
                    <TableHead key={h.id}>
                      {h.isPlaceholder
                        ? null
                        : flexRender(h.column.columnDef.header, h.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.original.id === selectedId ? "selected" : undefined}
                    className="cursor-pointer"
                    onClick={() => onSelect(row.original)}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-20 text-center text-muted-foreground">
                    No tasks found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}

        {view === "list" ? (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3">
            <p className="text-sm text-muted-foreground">
              {filtered.length} task{filtered.length === 1 ? "" : "s"}
            </p>
            <div className="flex items-center gap-2">
              <Label className="sr-only">Rows per page</Label>
              <Select
                value={String(table.getState().pagination.pageSize)}
                onValueChange={(v) => table.setPageSize(Number(v))}
              >
                <SelectTrigger className="h-8 w-16">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {[10, 20, 30].map((n) => (
                      <SelectItem key={n} value={String(n)}>
                        {n}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              <span className="text-sm text-muted-foreground">
                {table.getState().pagination.pageIndex + 1} / {table.getPageCount() || 1}
              </span>
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                <ChevronLeftIcon />
              </Button>
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                <ChevronRightIcon />
              </Button>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}
