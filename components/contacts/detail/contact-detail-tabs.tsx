"use client"

import Link from "next/link"
import { toast } from "sonner"

import { RelationshipScore } from "@/components/contacts/relationship-score"
import { ActivityTimeline } from "@/components/contacts/detail/activity-timeline"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Contact } from "@/lib/types/contact"
import type { ContactDetailData } from "@/lib/types/contact-detail"
import {
  CalendarIcon,
  DownloadIcon,
  PlusIcon,
  UploadIcon,
} from "lucide-react"


export function ContactDetailTabs({
  contact,
  detail,
}: {
  contact: Contact
  detail: ContactDetailData
}) {
  return (
    <Tabs defaultValue="overview" className="min-w-0">
      <div className="overflow-x-auto rounded-xl border bg-muted/40 p-1">
        <TabsList className="h-9 w-max min-w-full justify-start bg-transparent">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
          <TabsTrigger value="opportunities">Opportunities</TabsTrigger>
          <TabsTrigger value="meetings">Meetings</TabsTrigger>
          <TabsTrigger value="emails">Emails</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="overview" className="mt-4 space-y-4">
        <Card size="sm" className="shadow-none">
          <CardContent className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center">
            <RelationshipScore score={contact.relationshipScore} />
            <div className="hidden h-10 w-px shrink-0 bg-border sm:block" />
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <p>
                <span className="text-muted-foreground">Channel </span>
                <span className="font-medium">{detail.preferredChannel}</span>
              </p>
              <p>
                <span className="text-muted-foreground">Frequency </span>
                <span className="font-medium">{detail.contactFrequency}</span>
              </p>
              <p>
                <span className="text-muted-foreground">Next touch </span>
                <span className="font-medium">{contact.nextTouch}</span>
              </p>
            </div>
          </CardContent>
        </Card>

        <Card size="sm" className="shadow-none">
          <CardHeader className="pb-0">
            <CardTitle>Recent Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="divide-y">
              {detail.notes.slice(0, 2).map((note) => (
                <li key={note.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm leading-snug font-medium">{note.title}</p>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {note.date}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs leading-relaxed text-muted-foreground">
                    {note.content}
                  </p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card size="sm" className="shadow-none">
          <CardHeader>
            <CardTitle>Open Opportunities</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Opportunity</TableHead>
                  <TableHead>Stage</TableHead>
                  <TableHead>Fee</TableHead>
                  <TableHead>Probability</TableHead>
                  <TableHead>Expected Close</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {detail.opportunities.map((opp) => (
                  <TableRow key={opp.id}>
                    <TableCell className="font-medium">{opp.name}</TableCell>
                    <TableCell>{opp.stage}</TableCell>
                    <TableCell>{opp.expectedFee}</TableCell>
                    <TableCell>{opp.probability}%</TableCell>
                    <TableCell>{opp.closeDate}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card size="sm" className="shadow-none">
          <CardHeader>
            <CardTitle>Upcoming Meetings</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Meeting</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {detail.meetings
                  .filter((m) => m.status === "Upcoming")
                  .map((meeting) => (
                    <TableRow key={meeting.id}>
                      <TableCell className="font-medium">
                        {meeting.name}
                      </TableCell>
                      <TableCell>{meeting.date}</TableCell>
                      <TableCell>{meeting.time}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{meeting.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="activity" className="mt-4">
        <Card size="sm" className="shadow-none">
          <CardHeader>
            <CardTitle>Activity Timeline</CardTitle>
            <p className="text-sm text-muted-foreground">
              Recent interactions and updates
            </p>
          </CardHeader>
          <CardContent>
            <ActivityTimeline activities={detail.activities} />
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="notes" className="mt-4 space-y-4">
        <Card className="rounded-xl border shadow-none">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Add Note</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input placeholder="Note title" />
            <textarea
              className="min-h-28 w-full rounded-xl border bg-background px-3 py-2 text-sm ring-1 ring-foreground/10 outline-none focus:ring-foreground/20"
              placeholder="Write an internal note... Use @ to mention team members."
            />
            <Button size="sm" onClick={() => toast.success("Note saved")}>
              Save Note
            </Button>
          </CardContent>
        </Card>
        <div className="space-y-3">
          {detail.notes.map((note) => (
            <Card key={note.id} className="rounded-xl border shadow-none">
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-center gap-2">
                  <CardTitle className="text-base">{note.title}</CardTitle>
                  {note.pinned ? <Badge>Pinned</Badge> : null}
                  {note.private ? <Badge variant="outline">Private</Badge> : null}
                </div>
                <p className="text-xs text-muted-foreground">
                  {note.author} · {note.date}
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{note.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="opportunities" className="mt-4 space-y-4">
        <div className="flex justify-end">
          <Button size="sm" onClick={() => toast.message("Create opportunity")}>
            <PlusIcon data-icon="inline-start" />
            Create Opportunity
          </Button>
        </div>
        <Card className="rounded-xl border shadow-none">
          <CardContent className="overflow-x-auto pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Opportunity</TableHead>
                  <TableHead>Stage</TableHead>
                  <TableHead>Commodity</TableHead>
                  <TableHead>Deal Size</TableHead>
                  <TableHead>Expected Fee</TableHead>
                  <TableHead>Probability</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Close Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {detail.opportunities.map((opp) => (
                  <TableRow key={opp.id}>
                    <TableCell className="font-medium">{opp.name}</TableCell>
                    <TableCell>{opp.stage}</TableCell>
                    <TableCell>{opp.commodity}</TableCell>
                    <TableCell>{opp.dealSize}</TableCell>
                    <TableCell>{opp.expectedFee}</TableCell>
                    <TableCell>{opp.probability}%</TableCell>
                    <TableCell>{opp.owner}</TableCell>
                    <TableCell>{opp.closeDate}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{opp.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="meetings" className="mt-4 space-y-4">
        <div className="flex justify-end">
          <Button size="sm" onClick={() => toast.message("Schedule meeting")}>
            <CalendarIcon data-icon="inline-start" />
            Schedule Meeting
          </Button>
        </div>
        {detail.meetings.map((meeting) => (
          <Card key={meeting.id} className="rounded-xl border shadow-none">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-base">{meeting.name}</CardTitle>
                <Badge variant="outline">{meeting.status}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {meeting.date} · {meeting.time} · {meeting.duration}
              </p>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>
                <span className="text-muted-foreground">Participants: </span>
                {meeting.participants.join(", ")}
              </p>
              {meeting.notes ? (
                <p className="text-muted-foreground">{meeting.notes}</p>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </TabsContent>

      <TabsContent value="emails" className="mt-4 space-y-4">
        <div className="flex gap-2">
          <Button size="sm" onClick={() => toast.message("Compose email")}>
            Compose
          </Button>
          <Button size="sm" variant="outline">
            Open Gmail
          </Button>
        </div>
        {detail.emails.map((email) => (
          <Card key={email.id} className="rounded-xl border shadow-none">
            <CardContent className="flex items-start justify-between gap-4 pt-6">
              <div className="min-w-0">
                <p className="font-medium">{email.subject}</p>
                <p className="text-sm text-muted-foreground">
                  From {email.from} → {email.to}
                </p>
                <p className="text-xs text-muted-foreground">{email.date}</p>
              </div>
              <Badge variant="outline">{email.status}</Badge>
            </CardContent>
          </Card>
        ))}
      </TabsContent>

      <TabsContent value="documents" className="mt-4 space-y-4">
        <div className="flex gap-2">
          <Button size="sm" onClick={() => toast.message("Upload document")}>
            <UploadIcon data-icon="inline-start" />
            Upload
          </Button>
        </div>
        <Card className="rounded-xl border shadow-none">
          <CardContent className="overflow-x-auto pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>File</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Uploaded</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {detail.documents.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell className="font-medium">{doc.name}</TableCell>
                    <TableCell>{doc.type}</TableCell>
                    <TableCell>{doc.uploadedAt}</TableCell>
                    <TableCell>{doc.size}</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="ghost">
                        Preview
                      </Button>
                      <Button size="sm" variant="ghost">
                        <DownloadIcon />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}

export function ContactRelatedSection({
  contact,
  detail,
}: {
  contact: Contact
  detail: ContactDetailData
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card size="sm" className="shadow-none">
        <CardHeader>
          <CardTitle>Related Contacts</CardTitle>
          <p className="text-sm text-muted-foreground">
            People from {contact.organization}
          </p>
        </CardHeader>
        <CardContent className="space-y-2">
          {detail.relatedContacts.length ? (
            detail.relatedContacts.map((related) => (
              <div
                key={related.id}
                className="flex items-start justify-between gap-3 rounded-lg border px-3 py-2.5"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-snug font-medium">{related.name}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    {related.title} · {related.relationship}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="shrink-0"
                  nativeButton={false}
                  render={<Link href={`/contacts/${related.id}`} />}
                >
                  View
                </Button>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">
              No related contacts found.
            </p>
          )}
        </CardContent>
      </Card>

      <Card size="sm" className="shadow-none">
        <CardHeader>
          <CardTitle>Organization Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <ActivityTimeline activities={detail.orgActivity} />
        </CardContent>
      </Card>
    </div>
  )
}
