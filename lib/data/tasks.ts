import { defaultOpportunities } from "@/lib/data/opportunities"
import { defaultOrganizations } from "@/lib/data/organizations"
import type { Task } from "@/lib/types/task"
import {
  taskPriorities,
  taskStatuses,
  taskTypes,
} from "@/lib/types/task"

const owners = ["Steven", "Monty", "Mrinal", "Alex", "Nina"]

const contacts = [
  { id: "contact-org-1-1", name: "John Smith", org: "BlackRock" },
  { id: "contact-org-1-2", name: "Sarah Johnson", org: "BlackRock" },
  { id: "contact-org-2-1", name: "Michael Williams", org: "Goldman Sachs" },
  { id: "contact-org-3-1", name: "Emma Brown", org: "HSBC" },
  { id: "contact-org-5-1", name: "David Jones", org: "Rio Tinto" },
  { id: "contact-org-8-1", name: "Priya Garcia", org: "UBS" },
  { id: "contact-org-7-1", name: "James Miller", org: "Trafigura" },
  { id: "contact-org-4-1", name: "Olivia Davis", org: "JP Morgan" },
]

const taskTemplates: Array<{
  title: string
  taskType: (typeof taskTypes)[number]
  isFollowUp: boolean
  priority: (typeof taskPriorities)[number]
  status: (typeof taskStatuses)[number]
  dueOffset: number
  dueLabel: string
  contactIdx?: number
  oppIdx?: number
  tags: string[]
  description: string
}> = [
  {
    title: "Follow up with BlackRock regarding SAFE agreement",
    taskType: "Follow-up",
    isFollowUp: true,
    priority: "High",
    status: "Pending",
    dueOffset: 1,
    dueLabel: "Tomorrow",
    contactIdx: 0,
    oppIdx: 0,
    tags: ["Legal", "SAFE"],
    description: "Confirm legal review timeline and address outstanding comments on the SAFE agreement.",
  },
  {
    title: "Schedule investor meeting with Goldman Sachs",
    taskType: "Meeting",
    isFollowUp: false,
    priority: "High",
    status: "In Progress",
    dueOffset: 0,
    dueLabel: "Today",
    contactIdx: 2,
    oppIdx: 1,
    tags: ["Meeting", "Investor"],
    description: "Coordinate IC presentation slot with Goldman commodities desk.",
  },
  {
    title: "Send UBS tokenization proposal",
    taskType: "Email",
    isFollowUp: true,
    priority: "High",
    status: "Pending",
    dueOffset: 0,
    dueLabel: "Today",
    contactIdx: 5,
    oppIdx: 2,
    tags: ["Proposal", "Tokenization"],
    description: "Finalize and send updated proposal deck with fee structure.",
  },
  {
    title: "Legal review — Rio Tinto NDA",
    taskType: "Legal Review",
    isFollowUp: false,
    priority: "Medium",
    status: "Waiting",
    dueOffset: 2,
    dueLabel: "In 2 days",
    contactIdx: 4,
    oppIdx: 3,
    tags: ["Legal", "NDA"],
    description: "Awaiting counsel feedback on mutual NDA before data room access.",
  },
  {
    title: "Phone call with HSBC re: copper mandate",
    taskType: "Phone Call",
    isFollowUp: true,
    priority: "Medium",
    status: "Pending",
    dueOffset: 0,
    dueLabel: "Today",
    contactIdx: 3,
    oppIdx: 4,
    tags: ["Copper", "Follow-up"],
    description: "Discuss mandate scope and expected timeline for copper advisory.",
  },
  {
    title: "Review SAFE document — BlackRock",
    taskType: "Document",
    isFollowUp: false,
    priority: "High",
    status: "In Progress",
    dueOffset: -1,
    dueLabel: "Yesterday",
    contactIdx: 0,
    oppIdx: 0,
    tags: ["SAFE", "Document"],
    description: "Cross-check SAFE terms against internal compliance checklist.",
  },
  {
    title: "Reminder: Trafigura quarterly check-in",
    taskType: "Reminder",
    isFollowUp: true,
    priority: "Low",
    status: "Pending",
    dueOffset: 3,
    dueLabel: "This week",
    contactIdx: 6,
    tags: ["Relationship"],
    description: "Quarterly relationship touchpoint with Trafigura commodities team.",
  },
  {
    title: "Prepare IC memo for JP Morgan deal",
    taskType: "Internal Task",
    isFollowUp: false,
    priority: "Medium",
    status: "In Progress",
    dueOffset: 1,
    dueLabel: "Tomorrow",
    contactIdx: 7,
    oppIdx: 5,
    tags: ["Internal", "IC"],
    description: "Draft investment committee memo with risk summary and fee model.",
  },
  {
    title: "Follow up — Rio Tinto no reply in 12 days",
    taskType: "Follow-up",
    isFollowUp: true,
    priority: "High",
    status: "Pending",
    dueOffset: -3,
    dueLabel: "3 days ago",
    contactIdx: 4,
    oppIdx: 3,
    tags: ["Overdue", "Follow-up"],
    description: "Rio Tinto has not responded to last outreach. Send gentle nudge email.",
  },
  {
    title: "Calendar: BlackRock decision committee",
    taskType: "Meeting",
    isFollowUp: false,
    priority: "High",
    status: "Pending",
    dueOffset: 4,
    dueLabel: "Next week",
    contactIdx: 1,
    oppIdx: 0,
    tags: ["Meeting", "Calendar"],
    description: "Decision committee presentation for Gold Tokenization Round.",
  },
]

function pick<T>(items: readonly T[], index: number): T {
  return items[index % items.length]
}

function addDays(base: Date, days: number) {
  const d = new Date(base)
  d.setDate(d.getDate() + days)
  return d.toISOString().split("T")[0]
}

function createTask(index: number): Task {
  const today = new Date()
  const template = taskTemplates[index % taskTemplates.length]
  const contact = template.contactIdx !== undefined ? contacts[template.contactIdx] : undefined
  const org =
    contact?.org ??
    pick(defaultOrganizations, index).name
  const orgRecord = defaultOrganizations.find((o) => o.name === org) ?? defaultOrganizations[0]
  const opp =
    template.oppIdx !== undefined ? defaultOpportunities[template.oppIdx] : undefined

  const dueOffset =
    index < 10
      ? template.dueOffset
      : (index % 14) - 5
  const dueDate = addDays(today, dueOffset)

  let dueDateLabel = template.dueLabel
  if (index >= 10) {
    if (dueOffset === 0) dueDateLabel = "Today"
    else if (dueOffset === 1) dueDateLabel = "Tomorrow"
    else if (dueOffset === -1) dueDateLabel = "Yesterday"
    else if (dueOffset < 0) dueDateLabel = `${Math.abs(dueOffset)} days ago`
    else if (dueOffset <= 7) dueDateLabel = "This week"
    else dueDateLabel = "Next week"
  }

  const status =
    index % 17 === 0
      ? "Completed"
      : index % 23 === 0
        ? "Cancelled"
        : template.status

  const created = addDays(today, -(index % 30 + 1))
  const updated = addDays(today, -(index % 5))

  const title =
    index === 0
      ? "Follow up with BlackRock regarding SAFE agreement"
      : index < taskTemplates.length
        ? template.title
        : `${pick(taskTypes, index)} — ${org} ${pick(["mandate", "proposal", "review", "sync"], index)}`

  return {
    id: `task-${index + 1}`,
    title,
    description:
      index < taskTemplates.length
        ? template.description
        : `Task related to ${org} pipeline activity and ongoing deal coordination.`,
    contactId: contact?.id,
    contactName: contact?.name,
    organizationId: orgRecord.id,
    organization: org,
    opportunityId: opp?.id,
    opportunityName: opp?.name,
    priority: index < taskTemplates.length ? template.priority : pick(taskPriorities, index),
    dueDate,
    dueDateLabel,
    owner: index === 0 ? "Steven" : pick(owners, index),
    status,
    taskType: index < taskTemplates.length ? template.taskType : pick(taskTypes, index),
    createdBy: pick(owners, index + 1),
    assignedTo: index === 0 ? "Steven" : pick(owners, index),
    tags:
      index < taskTemplates.length
        ? template.tags
        : [pick(["Legal", "Investor", "Proposal", "Meeting", "SAFE"], index)],
    isFollowUp:
      index < taskTemplates.length
        ? template.isFollowUp
        : index % 3 === 0,
    lastInteraction: pick(["Today", "2 days ago", "1 week ago", "12 days ago"], index),
    nextAction: pick(
      ["Send proposal", "Schedule call", "Review documents", "Follow up email"],
      index
    ),
    createdAt: created,
    updatedAt: updated,
    checklist: [
      { id: `cl-${index}-1`, label: "Review context", done: index % 2 === 0 },
      { id: `cl-${index}-2`, label: "Prepare materials", done: index % 3 === 0 },
      { id: `cl-${index}-3`, label: "Send follow-up", done: status === "Completed" },
    ],
    notes:
      index % 4 === 0
        ? [
            {
              id: `note-${index}`,
              content: "Internal note: prioritize this before end of week.",
              date: updated,
            },
          ]
        : [],
  }
}

export const defaultTasks: Task[] = Array.from({ length: 40 }, (_, i) =>
  createTask(i)
)

export function assignTaskIds(
  tasks: Array<Omit<Task, "id"> & { id?: string }>,
  existing: Task[]
): Task[] {
  const maxId = existing.reduce((max, task) => {
    const numeric = Number(task.id.replace(/\D/g, ""))
    return Number.isNaN(numeric) ? max : Math.max(max, numeric)
  }, existing.length)

  return tasks.map((task, index) => {
    const { id: _ignored, ...rest } = task
    return {
      ...rest,
      checklist: rest.checklist ?? [],
      notes: rest.notes ?? [],
      id: `task-${maxId + index + 1}`,
    }
  })
}

export function getTaskFilterOptions(tasks: Task[]) {
  return {
    owners: [...new Set(tasks.map((t) => t.owner))].sort(),
    contacts: [...new Set(tasks.map((t) => t.contactName).filter(Boolean))].sort() as string[],
    organizations: [...new Set(tasks.map((t) => t.organization))].sort(),
    opportunities: [
      ...new Set(tasks.map((t) => t.opportunityName).filter(Boolean)),
    ].sort() as string[],
    tags: [...new Set(tasks.flatMap((t) => t.tags))].sort(),
  }
}

export function getTaskStats(tasks: Task[], currentOwner = "Steven") {
  const today = new Date().toISOString().split("T")[0]
  const weekAgo = new Date()
  weekAgo.setDate(weekAgo.getDate() - 7)
  const weekAgoStr = weekAgo.toISOString().split("T")[0]

  const myTasks = tasks.filter(
    (t) => t.assignedTo === currentOwner && t.status !== "Completed" && t.status !== "Cancelled"
  )
  const dueToday = tasks.filter(
    (t) => t.dueDate === today && t.status !== "Completed" && t.status !== "Cancelled"
  )
  const overdue = tasks.filter((t) => {
    if (t.status === "Completed" || t.status === "Cancelled") return false
    return t.dueDate < today
  })
  const completedThisWeek = tasks.filter(
    (t) => t.status === "Completed" && t.updatedAt >= weekAgoStr
  )
  const upcomingThisWeek = tasks.filter((t) => {
    if (t.status === "Completed" || t.status === "Cancelled") return false
    const due = new Date(`${t.dueDate}T12:00:00`)
    const end = new Date()
    end.setDate(end.getDate() + 7)
    return due > new Date() && due <= end
  })
  const followUpsPending = tasks.filter(
    (t) =>
      (t.isFollowUp || t.taskType === "Follow-up") &&
      t.status !== "Completed" &&
      t.status !== "Cancelled"
  )

  return {
    myTasks: myTasks.length,
    dueToday: dueToday.length,
    overdue: overdue.length,
    completedThisWeek: completedThisWeek.length,
    upcomingThisWeek: upcomingThisWeek.length,
    followUpsPending: followUpsPending.length,
  }
}
