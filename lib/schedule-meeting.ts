export type ScheduleMeetingDefaults = {
  title?: string
  description?: string
  location?: string
  organization?: string
  attendees?: string
  date?: string
  time?: string
  durationMinutes?: number
}

export type CreateCalendarEventPayload = {
  title: string
  description?: string
  location?: string
  start: string
  end: string
  attendees?: string[]
}

export type CreateCalendarEventResponse = {
  event: {
    id: string
    htmlLink?: string | null
    calendarId: string
  }
}

export type CalendarWriteStatus = {
  writeEnabled: boolean
  calendarId: string | null
}

export async function fetchCalendarWriteStatus() {
  const response = await fetch("/api/calendar/status")
  if (!response.ok) {
    return { writeEnabled: false, calendarId: null } satisfies CalendarWriteStatus
  }
  return (await response.json()) as CalendarWriteStatus
}

export async function createCalendarEvent(payload: CreateCalendarEventPayload) {
  const response = await fetch("/api/calendar/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(
      typeof data.error === "string"
        ? data.error
        : typeof data.message === "string"
          ? data.message
          : "Failed to create calendar event"
    )
  }

  return data as CreateCalendarEventResponse
}

export function buildLocalDateTime(date: string, time: string) {
  return `${date}T${time}:00`
}

export function addMinutesToLocalDateTime(
  date: string,
  time: string,
  minutes: number
) {
  const start = new Date(`${date}T${time}:00`)
  const end = new Date(start.getTime() + minutes * 60 * 1000)
  const endDate = end.toISOString().split("T")[0]
  const endTime = end.toTimeString().slice(0, 5)
  return buildLocalDateTime(endDate, endTime)
}

export function parseAttendeeEmails(value: string) {
  return value
    .split(",")
    .map((email) => email.trim())
    .filter(Boolean)
}
