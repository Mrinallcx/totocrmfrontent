"use client"

import * as React from "react"

import { useAppAuth } from "@/components/providers/auth-provider"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useScheduleMeetingDialog } from "@/components/calendar/schedule-meeting-dialog"
import {
  getGoogleCalendarEmbedUrl,
  getGoogleCalendarOpenUrl,
  getGoogleCalendarTimezone,
  type GoogleCalendarView,
} from "@/lib/google-calendar"
import { CalendarDaysIcon, ExternalLinkIcon, LogInIcon, PlusIcon } from "lucide-react"

function CalendarSetupPrompt() {
  return (
    <Card className="shadow-none">
      <CardHeader>
        <CardTitle>Set up team calendar</CardTitle>
        <CardDescription>
          Add a shared Google Calendar ID so everyone can view it without signing in.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm text-muted-foreground">
        <ol className="list-decimal space-y-2 pl-5">
          <li>Create or open a Google Calendar for your team.</li>
          <li>Settings → Integrate calendar → copy Calendar ID or embed URL.</li>
          <li>Share the calendar (at least &quot;See all event details&quot;).</li>
          <li>Add to <code className="rounded bg-muted px-1.5 py-0.5">.env.local</code>:</li>
        </ol>
        <pre className="overflow-x-auto rounded-lg border bg-muted/40 p-3 text-xs">
{`NEXT_PUBLIC_GOOGLE_CALENDAR_ID=team@group.calendar.google.com
# or paste full embed URL:
# NEXT_PUBLIC_GOOGLE_CALENDAR_EMBED_URL=https://calendar.google.com/calendar/embed?src=...

# Optional: sign in to also show personal calendar
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
AUTH_SECRET=...`}
        </pre>
      </CardContent>
    </Card>
  )
}

export function GoogleCalendarEmbed({
  authConfigured,
  defaultCalendarIds,
  defaultEmbedUrl,
}: {
  authConfigured: boolean
  defaultCalendarIds: string[]
  defaultEmbedUrl?: string
}) {
  const { data: session, status, signIn, signOut } = useAppAuth()
  const [view, setView] = React.useState<GoogleCalendarView>("WEEK")
  const { openScheduleMeeting, dialog: scheduleMeetingDialog } =
    useScheduleMeetingDialog({
      title: "Toto CRM Meeting",
      description: "Scheduled from Toto CRM",
    })

  const userEmail = session?.user?.email
  const hasDefault = defaultCalendarIds.length > 0 || Boolean(defaultEmbedUrl)

  if (status === "loading") {
    return (
      <div className="flex min-h-[50vh] items-center justify-center rounded-xl border bg-muted/20">
        <p className="text-sm text-muted-foreground">Loading calendar...</p>
      </div>
    )
  }

  if (!userEmail && !hasDefault) {
    return <CalendarSetupPrompt />
  }

  const timezone = getGoogleCalendarTimezone()

  const calendarIds = userEmail
    ? [userEmail, ...defaultCalendarIds.filter((id) => id !== userEmail)]
    : defaultCalendarIds

  const embedUrl =
    !userEmail && defaultEmbedUrl
      ? defaultEmbedUrl
      : getGoogleCalendarEmbedUrl({
          calendarIds,
          view,
          timezone,
        })

  const openCalendarId = userEmail ?? defaultCalendarIds[0]

  const viewLabel = userEmail
    ? `Personal + team calendar — ${userEmail}`
    : "Team calendar (no sign-in required)"

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      {scheduleMeetingDialog}
      {!userEmail && hasDefault && authConfigured ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-muted/30 px-3 py-2">
          <p className="text-xs text-muted-foreground">
            Viewing shared team calendar. Sign in to also see your personal calendar.
          </p>
          <Button
            size="sm"
            variant="outline"
            onClick={() => signIn("google", { callbackUrl: "/calendar" })}
          >
            <LogInIcon data-icon="inline-start" />
            Sign in with Google
          </Button>
        </div>
      ) : null}

      {!userEmail && hasDefault ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          If you see a Google sign-in screen below, your calendar is still private. In Google
          Calendar → calendar Settings → enable <strong>Make available to public</strong>, or
          create a separate team calendar and use that ID instead of your personal one.
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {!( !userEmail && defaultEmbedUrl) ? (
            <ToggleGroup
              value={[view]}
              onValueChange={(v) => v[0] && setView(v[0] as GoogleCalendarView)}
              variant="outline"
              size="sm"
              spacing={0}
            >
              <ToggleGroupItem value="MONTH" className="h-8 px-3 text-xs">
                Month
              </ToggleGroupItem>
              <ToggleGroupItem value="WEEK" className="h-8 px-3 text-xs">
                Week
              </ToggleGroupItem>
              <ToggleGroupItem value="AGENDA" className="h-8 px-3 text-xs">
                Agenda
              </ToggleGroupItem>
            </ToggleGroup>
          ) : null}

          <p className="text-xs text-muted-foreground">{viewLabel}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" onClick={() => openScheduleMeeting()}>
            <PlusIcon data-icon="inline-start" />
            Schedule meeting
          </Button>
          <Button
            size="sm"
            variant="outline"
            nativeButton={false}
            render={
              <a
                href={getGoogleCalendarOpenUrl(openCalendarId)}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <ExternalLinkIcon data-icon="inline-start" />
            Open in Google
          </Button>
          {userEmail ? (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => signOut({ callbackUrl: "/calendar" })}
            >
              Switch account
            </Button>
          ) : null}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-hidden rounded-xl border bg-card">
        <iframe
          key={`${userEmail ?? "team"}-${view}`}
          title="Google Calendar"
          src={embedUrl}
          className="h-full min-h-[70vh] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  )
}

export function CalendarPageClient({
  authConfigured,
  defaultCalendarIds,
  defaultEmbedUrl,
}: {
  authConfigured: boolean
  defaultCalendarIds: string[]
  defaultEmbedUrl?: string
}) {
  const { data: session } = useAppAuth()
  const hasDefault = defaultCalendarIds.length > 0 || Boolean(defaultEmbedUrl)

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 p-4 md:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Calendar</h2>
          <p className="text-sm text-muted-foreground">
            {session?.user?.email
              ? `Your Google Calendar — ${session.user.email}`
              : hasDefault
                ? "Shared team calendar — no sign-in required"
                : "Configure a team calendar for everyone to view"}
          </p>
        </div>
        <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
          <CalendarDaysIcon className="size-4 text-muted-foreground" />
        </div>
      </div>

      <GoogleCalendarEmbed
        authConfigured={authConfigured}
        defaultCalendarIds={defaultCalendarIds}
        defaultEmbedUrl={defaultEmbedUrl}
      />
    </div>
  )
}
