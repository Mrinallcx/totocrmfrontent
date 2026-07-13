import type { ActivityDayGroup, PlatformActivity } from "@/lib/types/activity"

function hoursAgo(hours: number) {
  const date = new Date()
  date.setHours(date.getHours() - hours, 0, 0, 0)
  return date.toISOString()
}

function daysAgo(days: number, hour = 10) {
  const date = new Date()
  date.setDate(date.getDate() - days)
  date.setHours(hour, 30, 0, 0)
  return date.toISOString()
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-GB", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
}

function withTime(activity: Omit<PlatformActivity, "time">): PlatformActivity {
  return { ...activity, time: formatTime(activity.timestamp) }
}

const rawActivities: Omit<PlatformActivity, "time">[] = [
  {
    id: "act-1",
    type: "email_sent",
    actor: "Steven",
    actorEmail: "steven@totocrm.com",
    summary: "Steven sent email to BlackRock",
    entityType: "organization",
    entityName: "BlackRock",
    entityHref: "/organizations/org-1",
    timestamp: hoursAgo(1),
  },
  {
    id: "act-2",
    type: "opportunity_moved",
    actor: "Monty",
    actorEmail: "monty@totocrm.com",
    summary: "Monty moved Gold Deal → Forecast",
    entityType: "opportunity",
    entityName: "Gold Deal",
    entityHref: "/opportunities/opp-2",
    timestamp: hoursAgo(2),
  },
  {
    id: "act-3",
    type: "opportunity_created",
    actor: "Mrinal",
    actorEmail: "mrinal@totofinance.co",
    summary: "Mrinal created Opportunity — Rio Tinto Copper Advisory",
    entityType: "opportunity",
    entityName: "Rio Tinto Copper Advisory",
    entityHref: "/opportunities/opp-5",
    timestamp: hoursAgo(3),
  },
  {
    id: "act-4",
    type: "calendar_synced",
    actor: "Steven",
    actorEmail: "steven@totocrm.com",
    summary: "Calendar synced with Google Calendar",
    entityType: "calendar",
    entityName: "Team Calendar",
    entityHref: "/calendar",
    timestamp: hoursAgo(4),
  },
  {
    id: "act-5",
    type: "document_uploaded",
    actor: "Monty",
    actorEmail: "monty@totocrm.com",
    summary: "Monty uploaded document — Goldman SAFE Agreement.pdf",
    entityType: "document",
    entityName: "Goldman SAFE Agreement.pdf",
    entityHref: "/opportunities/opp-1",
    timestamp: hoursAgo(5),
  },
  {
    id: "act-6",
    type: "follow_up_created",
    actor: "Steven",
    actorEmail: "steven@totocrm.com",
    summary: "Steven created follow-up with HSBC",
    entityType: "task",
    entityName: "Follow up with HSBC",
    entityHref: "/tasks",
    timestamp: hoursAgo(6),
  },
  {
    id: "act-7",
    type: "task_assigned",
    actor: "Mrinal",
    actorEmail: "mrinal@totofinance.co",
    summary: "Mrinal assigned task to Monty — Review BlackRock term sheet",
    entityType: "task",
    entityName: "Review BlackRock term sheet",
    entityHref: "/tasks",
    timestamp: hoursAgo(7),
  },
  {
    id: "act-8",
    type: "meeting_scheduled",
    actor: "Steven",
    actorEmail: "steven@totocrm.com",
    summary: "Steven scheduled meeting with Goldman Sachs",
    entityType: "meeting",
    entityName: "Goldman Sachs — pipeline review",
    entityHref: "/calendar",
    timestamp: hoursAgo(8),
  },
  {
    id: "act-9",
    type: "note_added",
    actor: "Monty",
    actorEmail: "monty@totocrm.com",
    summary: "Monty added note on UBS opportunity",
    entityType: "opportunity",
    entityName: "UBS Mandate",
    entityHref: "/opportunities/opp-4",
    timestamp: hoursAgo(9),
  },
  {
    id: "act-10",
    type: "contact_created",
    actor: "Mrinal",
    actorEmail: "mrinal@totofinance.co",
    summary: "Mrinal created contact — Sarah Chen",
    entityType: "contact",
    entityName: "Sarah Chen",
    entityHref: "/contacts/contact-12",
    timestamp: hoursAgo(10),
  },
  {
    id: "act-11",
    type: "meeting_completed",
    actor: "Steven",
    actorEmail: "steven@totocrm.com",
    summary: "Meeting completed with BlackRock",
    entityType: "meeting",
    entityName: "BlackRock IC review",
    entityHref: "/calendar",
    timestamp: daysAgo(1, 16),
  },
  {
    id: "act-12",
    type: "task_completed",
    actor: "Monty",
    actorEmail: "monty@totocrm.com",
    summary: "Monty completed task — Send proposal to Rio Tinto",
    entityType: "task",
    entityName: "Send proposal to Rio Tinto",
    entityHref: "/tasks",
    timestamp: daysAgo(1, 14),
  },
  {
    id: "act-13",
    type: "follow_up_created",
    actor: "Mrinal",
    actorEmail: "mrinal@totofinance.co",
    summary: "Mrinal created follow-up with JP Morgan",
    entityType: "task",
    entityName: "Follow up with JP Morgan",
    entityHref: "/tasks",
    timestamp: daysAgo(1, 11),
  },
  {
    id: "act-14",
    type: "email_received",
    actor: "Steven",
    actorEmail: "steven@totocrm.com",
    summary: "Steven received email from Goldman Sachs",
    entityType: "email",
    entityName: "Re: Proposal feedback",
    entityHref: "/opportunities/opp-1",
    timestamp: daysAgo(1, 9),
  },
  {
    id: "act-15",
    type: "opportunity_updated",
    actor: "Monty",
    actorEmail: "monty@totocrm.com",
    summary: "Monty updated opportunity — HSBC SAFE",
    entityType: "opportunity",
    entityName: "HSBC SAFE",
    entityHref: "/opportunities/opp-3",
    timestamp: daysAgo(1, 8),
  },
  {
    id: "act-16",
    type: "call_logged",
    actor: "Steven",
    actorEmail: "steven@totocrm.com",
    summary: "Steven logged call with Rio Tinto",
    entityType: "contact",
    entityName: "Rio Tinto",
    entityHref: "/organizations/org-5",
    timestamp: daysAgo(1, 6),
  },
  {
    id: "act-17",
    type: "document_uploaded",
    actor: "Mrinal",
    actorEmail: "mrinal@totofinance.co",
    summary: "Mrinal uploaded document — BlackRock NDA.pdf",
    entityType: "document",
    entityName: "BlackRock NDA.pdf",
    entityHref: "/organizations/org-1",
    timestamp: daysAgo(2, 15),
  },
  {
    id: "act-18",
    type: "organization_created",
    actor: "Steven",
    actorEmail: "steven@totocrm.com",
    summary: "Steven created organization — Standard Chartered",
    entityType: "organization",
    entityName: "Standard Chartered",
    entityHref: "/organizations/org-8",
    timestamp: daysAgo(2, 12),
  },
  {
    id: "act-19",
    type: "deal_closed",
    actor: "Monty",
    actorEmail: "monty@totocrm.com",
    summary: "Monty closed deal — Barclays Advisory (Won)",
    entityType: "opportunity",
    entityName: "Barclays Advisory",
    entityHref: "/opportunities/opp-6",
    timestamp: daysAgo(2, 10),
  },
  {
    id: "act-20",
    type: "task_created",
    actor: "Mrinal",
    actorEmail: "mrinal@totofinance.co",
    summary: "Mrinal created task — Schedule investor meeting with Goldman Sachs",
    entityType: "task",
    entityName: "Schedule investor meeting with Goldman Sachs",
    entityHref: "/tasks",
    timestamp: daysAgo(3, 14),
  },
  {
    id: "act-21",
    type: "meeting_scheduled",
    actor: "Steven",
    actorEmail: "steven@totocrm.com",
    summary: "Steven scheduled meeting with UBS",
    entityType: "meeting",
    entityName: "UBS — mandate discussion",
    entityHref: "/calendar",
    timestamp: daysAgo(3, 11),
  },
  {
    id: "act-22",
    type: "contact_updated",
    actor: "Monty",
    actorEmail: "monty@totocrm.com",
    summary: "Monty updated contact — James Miller",
    entityType: "contact",
    entityName: "James Miller",
    entityHref: "/contacts/contact-3",
    timestamp: daysAgo(4, 16),
  },
  {
    id: "act-23",
    type: "opportunity_moved",
    actor: "Mrinal",
    actorEmail: "mrinal@totofinance.co",
    summary: "Mrinal moved JP Morgan Deal → Negotiation",
    entityType: "opportunity",
    entityName: "JP Morgan Deal",
    entityHref: "/opportunities/opp-7",
    timestamp: daysAgo(4, 13),
  },
  {
    id: "act-24",
    type: "email_sent",
    actor: "Steven",
    actorEmail: "steven@totocrm.com",
    summary: "Steven sent email to Rio Tinto",
    entityType: "organization",
    entityName: "Rio Tinto",
    entityHref: "/organizations/org-5",
    timestamp: daysAgo(5, 10),
  },
  {
    id: "act-25",
    type: "calendar_synced",
    actor: "Monty",
    actorEmail: "monty@totocrm.com",
    summary: "Monty synced calendar with Google Calendar",
    entityType: "calendar",
    entityName: "Team Calendar",
    entityHref: "/calendar",
    timestamp: daysAgo(6, 9),
  },
]

export const platformActivities: PlatformActivity[] = rawActivities
  .map(withTime)
  .sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  )

export const activityActors = Array.from(
  new Map(
    platformActivities.map((activity) => [
      activity.actorEmail,
      { name: activity.actor, email: activity.actorEmail },
    ])
  ).values()
)

function getDayLabel(timestamp: string) {
  const date = new Date(timestamp)
  const now = new Date()
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const startOfDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const diffDays = Math.round(
    (startOfToday.getTime() - startOfDate.getTime()) / (1000 * 60 * 60 * 24)
  )

  if (diffDays === 0) return "Today"
  if (diffDays === 1) return "Yesterday"
  if (diffDays < 7) {
    return date.toLocaleDateString("en-GB", { weekday: "long" })
  }
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
  })
}

export function groupActivitiesByDay(
  activities: PlatformActivity[]
): ActivityDayGroup[] {
  const groups = new Map<string, ActivityDayGroup>()

  for (const activity of activities) {
    const label = getDayLabel(activity.timestamp)
    const key = new Date(activity.timestamp).toISOString().split("T")[0]
    const existing = groups.get(key)

    if (existing) {
      existing.activities.push(activity)
      continue
    }

    groups.set(key, { label, key, activities: [activity] })
  }

  return Array.from(groups.values())
}

export function getActivityStats(activities: PlatformActivity[]) {
  const todayKey = new Date().toISOString().split("T")[0]
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000

  const today = activities.filter(
    (activity) => activity.timestamp.split("T")[0] === todayKey
  ).length

  const thisWeek = activities.filter(
    (activity) => new Date(activity.timestamp).getTime() >= weekAgo
  ).length

  return { today, thisWeek, total: activities.length }
}
