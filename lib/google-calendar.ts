const DEFAULT_TIMEZONE = "Asia/Kolkata"

export type GoogleCalendarView = "MONTH" | "WEEK" | "AGENDA"

export function getGoogleCalendarTimezone() {
  return process.env.NEXT_PUBLIC_GOOGLE_CALENDAR_TIMEZONE?.trim() || DEFAULT_TIMEZONE
}

export function getTeamCalendarId() {
  return process.env.NEXT_PUBLIC_GOOGLE_TEAM_CALENDAR_ID?.trim()
}

export function getGoogleCalendarEmbedUrl({
  calendarIds,
  view = "WEEK",
  timezone = getGoogleCalendarTimezone(),
}: {
  calendarIds: string[]
  view?: GoogleCalendarView
  timezone?: string
}) {
  const params = new URLSearchParams({
    mode: view,
    ctz: timezone,
    wkst: "1",
    showTitle: "0",
    showNav: "1",
    showDate: "1",
    showPrint: "0",
    showTabs: "1",
    showCalendars: "0",
  })

  for (const id of calendarIds) {
    params.append("src", id)
  }

  return `https://calendar.google.com/calendar/embed?${params.toString()}`
}

export function getGoogleCalendarOpenUrl(calendarId?: string) {
  if (calendarId) {
    return `https://calendar.google.com/calendar/u/0/r?cid=${encodeURIComponent(calendarId)}`
  }
  return "https://calendar.google.com/"
}

export function getGoogleCalendarCreateUrl({
  title,
  details,
  location,
  start,
  end,
}: {
  title: string
  details?: string
  location?: string
  start?: Date
  end?: Date
}) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
  })

  if (details) params.set("details", details)
  if (location) params.set("location", location)

  if (start && end) {
    params.set(
      "dates",
      `${formatGoogleDate(start)}/${formatGoogleDate(end)}`
    )
  }

  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

function formatGoogleDate(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"
}

export function getDefaultCalendarId() {
  return (
    process.env.NEXT_PUBLIC_GOOGLE_CALENDAR_ID?.trim() ||
    process.env.NEXT_PUBLIC_GOOGLE_TEAM_CALENDAR_ID?.trim()
  )
}

export function getDefaultCalendarEmbedUrl() {
  return process.env.NEXT_PUBLIC_GOOGLE_CALENDAR_EMBED_URL?.trim()
}

export function parseCalendarIdFromEmbedUrl(embedUrl?: string) {
  if (!embedUrl) return undefined

  try {
    const url = new URL(embedUrl)
    const src = url.searchParams.get("src")
    return src?.trim() || undefined
  } catch {
    return undefined
  }
}

export function getWritableCalendarId() {
  return (
    process.env.GOOGLE_CALENDAR_ID?.trim() ||
    getDefaultCalendarId() ||
    parseCalendarIdFromEmbedUrl(getDefaultCalendarEmbedUrl())
  )
}

export function getDefaultCalendarIds() {
  const id = getDefaultCalendarId()
  return id ? [id] : []
}

export function hasDefaultCalendar() {
  return Boolean(getDefaultCalendarId() || getDefaultCalendarEmbedUrl())
}

export function getCalendarIdsForUser(userEmail: string) {
  const ids = [userEmail]
  const teamId = getTeamCalendarId() ?? getDefaultCalendarId()
  if (teamId && teamId !== userEmail && !ids.includes(teamId)) {
    ids.push(teamId)
  }
  return ids
}

export function isGoogleAuthConfigured() {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() &&
      process.env.GOOGLE_CLIENT_SECRET?.trim()
  )
}
