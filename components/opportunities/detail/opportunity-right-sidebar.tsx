import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Opportunity } from "@/lib/types/opportunity"
import type { OpportunityDetailData } from "@/lib/types/opportunity-detail"
import Link from "next/link"
import {
  CalendarIcon,
  CheckIcon,
  FileIcon,
  HandshakeIcon,
  MailIcon,
  PlusIcon,
  UsersIcon,
} from "lucide-react"

export function OpportunityRightSidebar({
  opportunity,
  detail,
}: {
  opportunity: Opportunity
  detail: OpportunityDetailData
}) {
  const upcoming = detail.meetings.filter((m) => m.status === "Upcoming")

  return (
    <div className="space-y-4">
      <Card size="sm" className="shadow-none">
        <CardHeader><CardTitle>Next Action</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm font-medium">{detail.nextAction}</p>
          <p className="text-xs text-muted-foreground">Due {detail.nextActionDue}</p>
          <Button size="sm" className="w-full"><CheckIcon />Mark Complete</Button>
        </CardContent>
      </Card>

      <Card size="sm" className="shadow-none">
        <CardHeader><CardTitle>Upcoming Meetings</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {upcoming.map((m) => (
            <div key={m.id} className="rounded-lg border px-3 py-2 text-sm">
              <div className="flex items-center gap-1.5 font-medium"><CalendarIcon className="size-3.5 text-muted-foreground" />{m.name}</div>
              <p className="mt-1 text-xs text-muted-foreground">{m.date} · {m.time}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card size="sm" className="shadow-none">
        <CardHeader><CardTitle>Open Tasks</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {detail.tasks.filter((t) => t.status !== "Done").slice(0, 3).map((t) => (
            <div key={t.id} className="rounded-lg border px-3 py-2 text-sm">
              <p className="font-medium">{t.title}</p>
              <p className="text-xs text-muted-foreground">{t.dueDate}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card size="sm" className="shadow-none">
        <CardHeader><CardTitle>Related Contacts</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {detail.relatedContacts.map((c) => (
            <div key={c.id} className="flex items-center justify-between gap-2 rounded-lg border px-3 py-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.role}</p>
              </div>
              <Button size="sm" variant="outline" nativeButton={false} render={<Link href={`/contacts/${c.contactId}`} />}>View</Button>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card size="sm" className="shadow-none">
        <CardHeader><CardTitle>Related Documents</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {detail.documents.slice(0, 3).map((d) => (
            <div key={d.id} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm">
              <FileIcon className="size-4 text-muted-foreground" />
              <span className="truncate">{d.name}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card size="sm" className="shadow-none">
        <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
        <CardContent className="grid gap-2">
          <Button variant="outline" size="sm" className="justify-start"><MailIcon />Send Email</Button>
          <Button variant="outline" size="sm" className="justify-start"><CalendarIcon />Schedule Meeting</Button>
          <Button variant="outline" size="sm" className="justify-start"><HandshakeIcon />Create Opportunity</Button>
          <Button variant="outline" size="sm" className="justify-start"><PlusIcon />Add Contact</Button>
        </CardContent>
      </Card>
    </div>
  )
}
