import { isCalendarWriteConfigured } from "@/lib/google-calendar-api"
import { getWritableCalendarId } from "@/lib/google-calendar"

export async function GET() {
  return Response.json({
    writeEnabled: isCalendarWriteConfigured(),
    calendarId: getWritableCalendarId() ?? null,
  })
}
