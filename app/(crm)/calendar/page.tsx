import { CalendarPageClient } from "@/components/calendar/calendar-page-client"
import { isAuthEnabled } from "@/lib/auth-config"
import {
  getDefaultCalendarEmbedUrl,
  getDefaultCalendarIds,
} from "@/lib/google-calendar"

export default function CalendarPage() {
  const authConfigured = isAuthEnabled()

  return (
    <CalendarPageClient
      authConfigured={authConfigured}
      defaultCalendarIds={getDefaultCalendarIds()}
      defaultEmbedUrl={getDefaultCalendarEmbedUrl()}
    />
  )
}
