"use client"

import * as React from "react"
import { toast } from "sonner"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { getGoogleCalendarCreateUrl } from "@/lib/google-calendar"
import {
  addMinutesToLocalDateTime,
  buildLocalDateTime,
  createCalendarEvent,
  fetchCalendarWriteStatus,
  parseAttendeeEmails,
  type ScheduleMeetingDefaults,
} from "@/lib/schedule-meeting"

const schema = z.object({
  title: z.string().min(1, "Title is required"),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  durationMinutes: z.coerce.number().min(15).max(480),
  description: z.string().optional(),
  location: z.string().optional(),
  attendees: z.string().optional(),
})

const durationOptions = [30, 45, 60, 90, 120] as const

function getDefaultDate() {
  return new Date().toISOString().split("T")[0]
}

function getDefaultTime() {
  const nextHour = new Date()
  nextHour.setHours(nextHour.getHours() + 1, 0, 0, 0)
  return nextHour.toTimeString().slice(0, 5)
}

type ScheduleMeetingDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  defaults?: ScheduleMeetingDefaults
  onScheduled?: (event: { id: string; htmlLink?: string | null }) => void
}

export function ScheduleMeetingDialog({
  open,
  onOpenChange,
  defaults,
  onScheduled,
}: ScheduleMeetingDialogProps) {
  const [title, setTitle] = React.useState("")
  const [description, setDescription] = React.useState("")
  const [location, setLocation] = React.useState("")
  const [attendees, setAttendees] = React.useState("")
  const [date, setDate] = React.useState(getDefaultDate())
  const [time, setTime] = React.useState(getDefaultTime())
  const [durationMinutes, setDurationMinutes] = React.useState<number>(60)
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [submitting, setSubmitting] = React.useState(false)
  const [writeEnabled, setWriteEnabled] = React.useState<boolean | null>(null)

  React.useEffect(() => {
    if (!open) return

    setTitle(defaults?.title ?? "")
    setDescription(defaults?.description ?? "")
    setLocation(defaults?.location ?? "")
    setAttendees(defaults?.attendees ?? "")
    setDate(defaults?.date ?? getDefaultDate())
    setTime(defaults?.time ?? getDefaultTime())
    setDurationMinutes(defaults?.durationMinutes ?? 60)
    setErrors({})

    fetchCalendarWriteStatus()
      .then((status) => setWriteEnabled(status.writeEnabled))
      .catch(() => setWriteEnabled(false))
  }, [open, defaults])

  async function openGoogleCalendarFallback(data: z.infer<typeof schema>) {
    const start = new Date(`${data.date}T${data.time}:00`)
    const end = new Date(start.getTime() + data.durationMinutes * 60 * 1000)
    const url = getGoogleCalendarCreateUrl({
      title: data.title,
      details: data.description,
      location: data.location,
      start,
      end,
    })
    window.open(url, "_blank", "noopener,noreferrer")
    toast.message("Opened Google Calendar — click Save to add the event")
    onOpenChange(false)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    const parsed = schema.safeParse({
      title,
      date,
      time,
      durationMinutes,
      description,
      location,
      attendees,
    })

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {}
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0])
        if (!fieldErrors[key]) fieldErrors[key] = issue.message
      }
      setErrors(fieldErrors)
      return
    }

    const data = parsed.data
    const attendeeEmails = data.attendees ? parseAttendeeEmails(data.attendees) : []
    const start = buildLocalDateTime(data.date, data.time)
    const end = addMinutesToLocalDateTime(
      data.date,
      data.time,
      data.durationMinutes
    )

    if (writeEnabled === false) {
      await openGoogleCalendarFallback(data)
      return
    }

    setSubmitting(true)
    try {
      const result = await createCalendarEvent({
        title: data.title,
        description: data.description,
        location: data.location,
        start,
        end,
        attendees: attendeeEmails.length ? attendeeEmails : undefined,
      })

      toast.success("Meeting added to Google Calendar", {
        action: result.event.htmlLink
          ? {
              label: "Open",
              onClick: () => window.open(result.event.htmlLink!, "_blank"),
            }
          : undefined,
      })

      onScheduled?.(result.event)
      onOpenChange(false)
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to schedule meeting"

      if (message.toLowerCase().includes("not configured")) {
        await openGoogleCalendarFallback(data)
        return
      }

      toast.error(message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Schedule meeting</DialogTitle>
          <DialogDescription>
            {writeEnabled
              ? "Creates the event directly on your team Google Calendar."
              : writeEnabled === false
                ? "Calendar API not set up yet — we'll open Google Calendar with details pre-filled."
                : "Checking calendar connection..."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="space-y-2">
            <Label htmlFor="meeting-title">Title</Label>
            <Input
              id="meeting-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="BlackRock — pipeline review"
            />
            {errors.title ? (
              <p className="text-xs text-destructive">{errors.title}</p>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="meeting-date">Date</Label>
              <Input
                id="meeting-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
              {errors.date ? (
                <p className="text-xs text-destructive">{errors.date}</p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="meeting-time">Time</Label>
              <Input
                id="meeting-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
              {errors.time ? (
                <p className="text-xs text-destructive">{errors.time}</p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="meeting-duration">Duration</Label>
              <Select
                value={String(durationMinutes)}
                onValueChange={(v) => v && setDurationMinutes(Number(v))}
              >
                <SelectTrigger id="meeting-duration">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {durationOptions.map((minutes) => (
                      <SelectItem key={minutes} value={String(minutes)}>
                        {minutes} min
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="meeting-attendees">Attendees (optional)</Label>
            <Input
              id="meeting-attendees"
              value={attendees}
              onChange={(e) => setAttendees(e.target.value)}
              placeholder="alex@blackrock.com, jane@goldmansachs.com"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="meeting-location">Location (optional)</Label>
            <Input
              id="meeting-location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Google Meet or office"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="meeting-description">Notes (optional)</Label>
            <Input
              id="meeting-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Agenda, context, or follow-up items"
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting
                ? "Scheduling..."
                : writeEnabled
                  ? "Add to Google Calendar"
                  : "Schedule meeting"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function useScheduleMeetingDialog(defaults?: ScheduleMeetingDefaults) {
  const [open, setOpen] = React.useState(false)
  const [dialogDefaults, setDialogDefaults] = React.useState<
    ScheduleMeetingDefaults | undefined
  >(defaults)

  const openScheduleMeeting = React.useCallback(
    (overrides?: ScheduleMeetingDefaults) => {
      setDialogDefaults({ ...defaults, ...overrides })
      setOpen(true)
    },
    [defaults]
  )

  const dialog = (
    <ScheduleMeetingDialog
      open={open}
      onOpenChange={setOpen}
      defaults={dialogDefaults}
    />
  )

  return { open, setOpen, openScheduleMeeting, dialog }
}
