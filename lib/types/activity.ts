export const platformActivityTypes = [
  "email_sent",
  "email_received",
  "opportunity_created",
  "opportunity_moved",
  "opportunity_updated",
  "meeting_scheduled",
  "meeting_completed",
  "task_created",
  "task_completed",
  "follow_up_created",
  "document_uploaded",
  "calendar_synced",
  "contact_created",
  "contact_updated",
  "organization_created",
  "note_added",
  "call_logged",
  "deal_closed",
  "task_assigned",
] as const

export type PlatformActivityType = (typeof platformActivityTypes)[number]

export type PlatformEntityType =
  | "contact"
  | "organization"
  | "opportunity"
  | "task"
  | "document"
  | "meeting"
  | "calendar"
  | "email"

export type PlatformActivity = {
  id: string
  type: PlatformActivityType
  actor: string
  actorEmail: string
  summary: string
  entityType?: PlatformEntityType
  entityName?: string
  entityHref?: string
  timestamp: string
  time: string
}

export type ActivityDayGroup = {
  label: string
  key: string
  activities: PlatformActivity[]
}
