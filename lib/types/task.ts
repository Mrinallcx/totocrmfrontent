export const taskStatuses = [
  "Pending",
  "In Progress",
  "Waiting",
  "Completed",
  "Cancelled",
] as const

export const taskPriorities = ["High", "Medium", "Low"] as const

export const taskTypes = [
  "Follow-up",
  "Meeting",
  "Email",
  "Phone Call",
  "Document",
  "Reminder",
  "Internal Task",
  "Legal Review",
] as const

export const taskSortOptions = [
  "Due Today",
  "Newest",
  "Oldest",
  "Priority",
  "Recently Updated",
] as const

export const taskTabs = [
  "all",
  "today",
  "upcoming",
  "overdue",
  "completed",
  "follow-ups",
] as const

export type TaskStatus = (typeof taskStatuses)[number]
export type TaskPriority = (typeof taskPriorities)[number]
export type TaskType = (typeof taskTypes)[number]
export type TaskSortOption = (typeof taskSortOptions)[number]
export type TaskTab = (typeof taskTabs)[number]

export type TaskChecklistItem = {
  id: string
  label: string
  done: boolean
}

export type TaskNote = {
  id: string
  content: string
  date: string
}

export type Task = {
  id: string
  title: string
  description: string
  contactId?: string
  contactName?: string
  organizationId?: string
  organization: string
  opportunityId?: string
  opportunityName?: string
  priority: TaskPriority
  dueDate: string
  dueDateLabel: string
  owner: string
  status: TaskStatus
  taskType: TaskType
  createdBy: string
  assignedTo: string
  tags: string[]
  isFollowUp: boolean
  lastInteraction?: string
  nextAction?: string
  createdAt: string
  updatedAt: string
  checklist: TaskChecklistItem[]
  notes: TaskNote[]
}

export type TaskFilters = {
  search: string
  status: string
  priority: string
  owner: string
  contact: string
  organization: string
  opportunity: string
  taskType: string
  dueDate: string
  tags: string
}

export const defaultTaskFilters: TaskFilters = {
  search: "",
  status: "all",
  priority: "all",
  owner: "all",
  contact: "all",
  organization: "all",
  opportunity: "all",
  taskType: "all",
  dueDate: "all",
  tags: "all",
}

const priorityOrder: Record<TaskPriority, number> = {
  High: 0,
  Medium: 1,
  Low: 2,
}

function isOverdue(task: Task) {
  if (task.status === "Completed" || task.status === "Cancelled") return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const due = new Date(`${task.dueDate}T12:00:00`)
  return due < today
}

function isToday(task: Task) {
  const today = new Date().toISOString().split("T")[0]
  return task.dueDate === today
}

function isUpcoming(task: Task) {
  if (task.status === "Completed" || task.status === "Cancelled") return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const due = new Date(`${task.dueDate}T12:00:00`)
  return due > today
}

export function filterTasksByTab(tasks: Task[], tab: TaskTab): Task[] {
  switch (tab) {
    case "today":
      return tasks.filter(isToday)
    case "upcoming":
      return tasks.filter(isUpcoming)
    case "overdue":
      return tasks.filter(isOverdue)
    case "completed":
      return tasks.filter((t) => t.status === "Completed")
    case "follow-ups":
      return tasks.filter((t) => t.isFollowUp || t.taskType === "Follow-up")
    default:
      return tasks
  }
}

export function filterTasks(tasks: Task[], filters: TaskFilters): Task[] {
  return tasks.filter((task) => {
    if (filters.search) {
      const q = filters.search.toLowerCase()
      const haystack = [
        task.title,
        task.contactName,
        task.organization,
        task.opportunityName,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
      if (!haystack.includes(q)) return false
    }
    if (filters.status !== "all" && task.status !== filters.status) return false
    if (filters.priority !== "all" && task.priority !== filters.priority) {
      return false
    }
    if (filters.owner !== "all" && task.owner !== filters.owner) return false
    if (filters.contact !== "all" && task.contactName !== filters.contact) {
      return false
    }
    if (
      filters.organization !== "all" &&
      task.organization !== filters.organization
    ) {
      return false
    }
    if (
      filters.opportunity !== "all" &&
      task.opportunityName !== filters.opportunity
    ) {
      return false
    }
    if (filters.taskType !== "all" && task.taskType !== filters.taskType) {
      return false
    }
    if (filters.dueDate !== "all") {
      if (filters.dueDate === "Today" && !isToday(task)) return false
      if (filters.dueDate === "Overdue" && !isOverdue(task)) return false
      if (filters.dueDate === "This Week") {
        const due = new Date(`${task.dueDate}T12:00:00`)
        const now = new Date()
        const weekEnd = new Date(now)
        weekEnd.setDate(now.getDate() + 7)
        if (due < now || due > weekEnd) return false
      }
    }
    if (filters.tags !== "all" && !task.tags.includes(filters.tags)) {
      return false
    }
    return true
  })
}

export function sortTasks(tasks: Task[], sort: TaskSortOption): Task[] {
  const copy = [...tasks]
  switch (sort) {
    case "Due Today":
      return copy.sort((a, b) => {
        const aToday = isToday(a) ? 0 : 1
        const bToday = isToday(b) ? 0 : 1
        if (aToday !== bToday) return aToday - bToday
        return a.dueDate.localeCompare(b.dueDate)
      })
    case "Oldest":
      return copy.sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    case "Priority":
      return copy.sort(
        (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
      )
    case "Recently Updated":
      return copy.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    case "Newest":
    default:
      return copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }
}
