import { z } from "zod"

import {
  createGoogleCalendarEvent,
  isCalendarWriteConfigured,
} from "@/lib/google-calendar-api"

const createEventSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  location: z.string().optional(),
  start: z.string().min(1, "Start time is required"),
  end: z.string().min(1, "End time is required"),
  attendees: z.array(z.string().email()).optional(),
})

export async function POST(request: Request) {
  if (!isCalendarWriteConfigured()) {
    return Response.json(
      {
        error: "Calendar write is not configured",
        message:
          "Add GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY, and share your calendar with the service account.",
      },
      { status: 503 }
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 })
  }

  const parsed = createEventSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json(
      { error: "Validation failed", issues: parsed.error.issues },
      { status: 400 }
    )
  }

  const start = new Date(parsed.data.start)
  const end = new Date(parsed.data.end)
  if (end <= start) {
    return Response.json(
      { error: "End time must be after start time" },
      { status: 400 }
    )
  }

  try {
    const event = await createGoogleCalendarEvent(parsed.data)
    return Response.json({ event })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create calendar event"
    return Response.json({ error: message }, { status: 500 })
  }
}
