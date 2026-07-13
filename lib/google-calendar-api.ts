import { google } from "googleapis"

import { getGoogleCalendarTimezone, getWritableCalendarId } from "@/lib/google-calendar"

export type CreateCalendarEventInput = {
  title: string
  description?: string
  location?: string
  start: string
  end: string
  attendees?: string[]
}

export type CreatedCalendarEvent = {
  id: string
  htmlLink?: string | null
  calendarId: string
}

function getServiceAccountCredentials() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim()
  const privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.trim()

  if (!email || !privateKey) {
    return null
  }

  return {
    email,
    key: privateKey.replace(/\\n/g, "\n"),
  }
}

export function isCalendarWriteConfigured() {
  return Boolean(getServiceAccountCredentials() && getWritableCalendarId())
}

export async function createGoogleCalendarEvent(
  input: CreateCalendarEventInput
): Promise<CreatedCalendarEvent> {
  const credentials = getServiceAccountCredentials()
  const calendarId = getWritableCalendarId()

  if (!credentials || !calendarId) {
    throw new Error(
      "Google Calendar write is not configured. Add service account credentials and a calendar ID."
    )
  }

  const auth = new google.auth.JWT({
    email: credentials.email,
    key: credentials.key,
    scopes: ["https://www.googleapis.com/auth/calendar"],
  })

  const calendar = google.calendar({ version: "v3", auth })
  const timezone = getGoogleCalendarTimezone()

  const response = await calendar.events.insert({
    calendarId,
    sendUpdates: input.attendees?.length ? "all" : "none",
    requestBody: {
      summary: input.title,
      description: input.description,
      location: input.location,
      start: {
        dateTime: input.start,
        timeZone: timezone,
      },
      end: {
        dateTime: input.end,
        timeZone: timezone,
      },
      attendees: input.attendees?.map((email) => ({ email: email.trim() })),
    },
  })

  if (!response.data.id) {
    throw new Error("Google Calendar did not return an event ID.")
  }

  return {
    id: response.data.id,
    htmlLink: response.data.htmlLink,
    calendarId,
  }
}
