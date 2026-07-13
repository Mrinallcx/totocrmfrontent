import type { PlatformActivity, PlatformActivityType } from "@/lib/types/activity"

export type Notification = {
  id: string
  activityId: string
  title: string
  message: string
  time: string
  timestamp: string
  read: boolean
  href?: string
}

const notificationTitles: Partial<Record<PlatformActivityType, string>> = {
  email_sent: "Email sent",
  email_received: "New email",
  opportunity_created: "New opportunity",
  opportunity_moved: "Stage updated",
  opportunity_updated: "Opportunity updated",
  meeting_scheduled: "Meeting scheduled",
  meeting_completed: "Meeting completed",
  task_created: "Task created",
  task_completed: "Task completed",
  follow_up_created: "Follow-up created",
  document_uploaded: "Document uploaded",
  calendar_synced: "Calendar synced",
  contact_created: "Contact created",
  contact_updated: "Contact updated",
  organization_created: "Organization created",
  note_added: "Note added",
  call_logged: "Call logged",
  deal_closed: "Deal closed",
  task_assigned: "Task assigned",
}

export function getNotificationTitle(type: PlatformActivityType) {
  return notificationTitles[type] ?? "Activity update"
}

export function mapActivityToNotification(
  activity: PlatformActivity,
  read = false
): Notification {
  return {
    id: `notif-${activity.id}`,
    activityId: activity.id,
    title: getNotificationTitle(activity.type),
    message: activity.summary,
    time: activity.time,
    timestamp: activity.timestamp,
    read,
    href: activity.entityHref ?? "/activity",
  }
}

export function getNotificationsFromActivity(
  activities: PlatformActivity[],
  options?: { limit?: number; unreadBeforeIndex?: number }
): Notification[] {
  const limit = options?.limit ?? 10
  const unreadBeforeIndex = options?.unreadBeforeIndex ?? 5

  return activities.slice(0, limit).map((activity, index) =>
    mapActivityToNotification(activity, index >= unreadBeforeIndex)
  )
}
