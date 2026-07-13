import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Contact } from "@/lib/types/contact"
import type { ContactDetailData } from "@/lib/types/contact-detail"
import {
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  Link2Icon,
  MailIcon,
  MessageCircleIcon,
  PhoneIcon,
} from "lucide-react"

function MetaRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="space-y-0.5">
      <p className="text-xs leading-none text-muted-foreground">{label}</p>
      <div className="text-sm leading-snug font-medium">{value}</div>
    </div>
  )
}

export function ContactRightSidebar({
  contact,
  detail,
}: {
  contact: Contact
  detail: ContactDetailData
}) {
  const upcomingMeeting = detail.meetings.find((m) => m.status === "Upcoming")

  return (
    <div className="space-y-4">
      <Card size="sm" className="shadow-none">
        <CardHeader>
          <CardTitle>Next Follow-up</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-3">
            <MetaRow label="Date" value={detail.followUpDate} />
            <MetaRow
              label="Priority"
              value={
                <Badge variant="outline" className="font-normal">
                  {detail.followUpPriority}
                </Badge>
              }
            />
            <MetaRow label="Status" value={detail.followUpStatusLabel} />
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" className="flex-1">
              <CheckIcon />
              Done
            </Button>
            <Button size="sm" variant="outline" className="flex-1">
              <ClockIcon />
              Reschedule
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card size="sm" className="shadow-none">
        <CardHeader>
          <CardTitle>Upcoming</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {detail.tasks.slice(0, 2).map((task) => (
            <div
              key={task.id}
              className="space-y-1 rounded-lg border px-3 py-2"
            >
              <p className="text-sm leading-snug font-medium">{task.title}</p>
              <Badge variant="outline" className="text-xs font-normal">
                {task.priority}
              </Badge>
            </div>
          ))}
          {upcomingMeeting ? (
            <div className="rounded-lg border px-3 py-2">
              <div className="flex items-center gap-1.5 text-sm font-medium">
                <CalendarIcon className="size-3.5 shrink-0 text-muted-foreground" />
                <span className="leading-snug">{upcomingMeeting.name}</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {upcomingMeeting.date} · {upcomingMeeting.time}
              </p>
            </div>
          ) : null}
        </CardContent>
      </Card>

      <Card size="sm" className="shadow-none">
        <CardHeader>
          <CardTitle>Quick Contact</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2">
          <Button variant="outline" size="sm" className="h-auto min-h-9 w-full justify-start py-2">
            <MailIcon className="shrink-0" />
            <span className="truncate text-left text-sm font-normal">
              {contact.email ?? "No email"}
            </span>
          </Button>
          <Button variant="outline" size="sm" className="h-auto min-h-9 w-full justify-start py-2">
            <PhoneIcon className="shrink-0" />
            <span className="truncate text-left text-sm font-normal">
              {contact.phone ?? "No phone"}
            </span>
          </Button>
          <Button variant="outline" size="sm" className="h-auto min-h-9 w-full justify-start py-2">
            <MessageCircleIcon className="shrink-0" />
            <span className="truncate text-left text-sm font-normal">
              {detail.telegram}
            </span>
          </Button>
          <Button variant="outline" size="sm" className="h-auto min-h-9 w-full justify-start py-2">
            <Link2Icon className="shrink-0" />
            <span className="text-sm font-normal">LinkedIn</span>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
