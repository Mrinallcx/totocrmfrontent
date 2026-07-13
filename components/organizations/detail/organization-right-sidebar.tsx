import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Organization } from "@/lib/types/organization"
import type { OrganizationDetailData } from "@/lib/types/organization-detail"
import {
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  FileIcon,
  HandshakeIcon,
  MailIcon,
  PlusIcon,
} from "lucide-react"

function MetaRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="space-y-0.5">
      <p className="text-xs leading-none text-muted-foreground">{label}</p>
      <div className="text-sm leading-snug font-medium">{value}</div>
    </div>
  )
}

export function OrganizationRightSidebar({
  organization,
  detail,
}: {
  organization: Organization
  detail: OrganizationDetailData
}) {
  const upcomingMeetings = detail.meetings.filter((m) => m.status === "Upcoming")

  return (
    <div className="space-y-4">
      <Card size="sm" className="shadow-none">
        <CardHeader>
          <CardTitle>Next Follow-up</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <MetaRow label="Date" value={detail.followUpDate} />
          <MetaRow
            label="Priority"
            value={
              <Badge variant="outline" className="font-normal">
                {detail.followUpPriority}
              </Badge>
            }
          />
          <MetaRow label="Owner" value={detail.followUpOwner} />
          <div className="flex gap-2">
            <Button size="sm" variant="outline" className="flex-1">
              <CheckIcon />
              Complete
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
          <CardTitle>Open Tasks</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {detail.tasks.map((task) => (
            <div key={task.id} className="rounded-lg border px-3 py-2">
              <p className="text-sm font-medium leading-snug">{task.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {task.priority} · Due {task.dueDate}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card size="sm" className="shadow-none">
        <CardHeader>
          <CardTitle>Upcoming Meetings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {upcomingMeetings.map((meeting) => (
            <div key={meeting.id} className="rounded-lg border px-3 py-2 text-sm">
              <div className="flex items-center gap-1.5 font-medium">
                <CalendarIcon className="size-3.5 text-muted-foreground" />
                {meeting.name}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {meeting.date} · {meeting.time}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card size="sm" className="shadow-none">
        <CardHeader>
          <CardTitle>Recent Documents</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {detail.documents.slice(0, 3).map((doc) => (
            <div
              key={doc.id}
              className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm"
            >
              <FileIcon className="size-4 shrink-0 text-muted-foreground" />
              <span className="truncate">{doc.name}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card size="sm" className="shadow-none">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2">
          <Button variant="outline" size="sm" className="justify-start">
            <MailIcon />
            Send Email
          </Button>
          <Button variant="outline" size="sm" className="justify-start">
            <CalendarIcon />
            Schedule Meeting
          </Button>
          <Button variant="outline" size="sm" className="justify-start">
            <HandshakeIcon />
            Create Opportunity
          </Button>
          <Button variant="outline" size="sm" className="justify-start">
            <PlusIcon />
            Add Contact
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
