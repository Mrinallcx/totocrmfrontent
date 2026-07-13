"use client"

import * as React from "react"
import Link from "next/link"
import { toast } from "sonner"
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"

import { ActivityTimeline } from "@/components/contacts/detail/activity-timeline"
import { RelationshipScore } from "@/components/contacts/relationship-score"
import { RelationshipBadge } from "@/components/organizations/relationship-badge"
import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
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
import type { Organization } from "@/lib/types/organization"
import type { OrganizationDetailData } from "@/lib/types/organization-detail"
import type { ContactActivity } from "@/lib/types/contact-detail"
import {
  CalendarIcon,
  ClockIcon,
  DownloadIcon,
  HandshakeIcon,
  MessageCircleIcon,
  PlusIcon,
  UploadIcon,
  UsersIcon,
} from "lucide-react"

function RelationshipOverviewCard({
  organization,
  detail,
}: {
  organization: Organization
  detail: OrganizationDetailData
}) {
  const stats = [
    {
      label: "Last Interaction",
      value: organization.lastInteraction,
      icon: ClockIcon,
    },
    {
      label: "Next Follow-up",
      value: detail.nextFollowUp,
      icon: CalendarIcon,
    },
    {
      label: "Preferred Channel",
      value: detail.preferredCommunication,
      icon: MessageCircleIcon,
    },
    {
      label: "Open Opportunities",
      value: String(organization.openOpportunities),
      icon: HandshakeIcon,
    },
    {
      label: "Active Contacts",
      value: String(organization.contacts),
      icon: UsersIcon,
    },
  ]

  return (
    <Card size="sm" className="shadow-none">
      <CardHeader className="pb-2">
        <CardTitle>Relationship Overview</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col gap-3 rounded-lg border bg-muted/20 p-3 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1 sm:max-w-xs">
            <RelationshipScore score={organization.relationshipScore} />
          </div>
          <RelationshipBadge
            health={organization.relationshipHealth}
            score={organization.relationshipScore}
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-start gap-2.5 rounded-lg border px-3 py-2.5"
            >
              <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted">
                <stat.icon className="size-3.5 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs leading-none text-muted-foreground">
                  {stat.label}
                </p>
                <p className="mt-1 text-sm leading-snug font-medium">
                  {stat.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

const interactionChartConfig = {
  emails: { label: "Emails", color: "var(--chart-1)" },
  meetings: { label: "Meetings", color: "var(--chart-2)" },
  calls: { label: "Calls", color: "var(--chart-3)" },
} satisfies ChartConfig

const growthChartConfig = {
  contacts: { label: "Contacts", color: "var(--chart-1)" },
} satisfies ChartConfig

const pipelineChartConfig = {
  count: { label: "Deals", color: "var(--chart-2)" },
} satisfies ChartConfig

export function OrganizationDetailTabs({
  organization,
  detail,
}: {
  organization: Organization
  detail: OrganizationDetailData
}) {
  const activitiesAsContact = detail.activities as ContactActivity[]

  return (
    <Tabs defaultValue="overview" className="min-w-0">
      <div className="overflow-x-auto rounded-xl border bg-muted/40 p-1">
        <TabsList className="h-9 w-max min-w-full justify-start bg-transparent">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="contacts">Contacts</TabsTrigger>
          <TabsTrigger value="opportunities">Opportunities</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="meetings">Meetings</TabsTrigger>
          <TabsTrigger value="emails">Emails</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="overview" className="mt-4 space-y-4">
        <RelationshipOverviewCard organization={organization} detail={detail} />

        <Card size="sm" className="shadow-none">
          <CardHeader className="pb-3">
            <CardTitle>Key Decision Makers</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {detail.keyDecisionMakers.map((contact) => (
              <div
                key={contact.id}
                className="flex items-center justify-between gap-3 rounded-lg border p-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar className="size-9 rounded-lg">
                    <AvatarFallback className="rounded-lg text-xs">
                      {getInitials(contact.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{contact.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {contact.title}
                    </p>
                    <RelationshipScore score={contact.relationshipScore} />
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  nativeButton={false}
                  render={<Link href={`/contacts/${contact.id}`} />}
                >
                  View
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card size="sm" className="shadow-none">
          <CardHeader className="pb-3">
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ActivityTimeline activities={activitiesAsContact.slice(0, 6)} />
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="contacts" className="mt-4 space-y-4">
        <div className="flex justify-end">
          <Button size="sm" onClick={() => toast.message("Add contact")}>
            <PlusIcon data-icon="inline-start" />
            Add Contact
          </Button>
        </div>
        <Card size="sm" className="shadow-none">
          <CardContent className="overflow-x-auto pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead />
                  <TableHead>Name</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Last Contact</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {detail.contacts.map((contact) => (
                  <TableRow key={contact.id}>
                    <TableCell>
                      <Avatar className="size-7 rounded-md">
                        <AvatarFallback className="rounded-md text-[10px]">
                          {getInitials(contact.name)}
                        </AvatarFallback>
                      </Avatar>
                    </TableCell>
                    <TableCell className="font-medium">{contact.name}</TableCell>
                    <TableCell>{contact.title}</TableCell>
                    <TableCell>{contact.department}</TableCell>
                    <TableCell className="text-muted-foreground">{contact.email}</TableCell>
                    <TableCell>{contact.owner}</TableCell>
                    <TableCell>{contact.relationshipScore}%</TableCell>
                    <TableCell className="text-muted-foreground">{contact.lastContact}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{contact.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="opportunities" className="mt-4 space-y-4">
        <div className="flex justify-end">
          <Button size="sm" onClick={() => toast.message("Create opportunity")}>
            <PlusIcon data-icon="inline-start" />
            Create Opportunity
          </Button>
        </div>
        <Card size="sm" className="shadow-none">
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

      <TabsContent value="activity" className="mt-4">
        <Card size="sm" className="shadow-none">
          <CardHeader>
            <CardTitle>Activity Timeline</CardTitle>
            <p className="text-sm text-muted-foreground">
              {detail.activities.length} recorded interactions
            </p>
          </CardHeader>
          <CardContent>
            <ActivityTimeline activities={activitiesAsContact} />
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
          <Card key={meeting.id} size="sm" className="shadow-none">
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
              {meeting.actionItems?.length ? (
                <ul className="list-inside list-disc text-muted-foreground">
                  {meeting.actionItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {meeting.calendarLink ? (
                <a
                  href={meeting.calendarLink}
                  className="text-primary hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open in calendar
                </a>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </TabsContent>

      <TabsContent value="emails" className="mt-4 space-y-4">
        <div className="flex gap-2">
          <Button size="sm" onClick={() => toast.message("Compose email")}>
            Compose Email
          </Button>
          <Button size="sm" variant="outline">
            Open Gmail
          </Button>
        </div>
        {detail.emails.map((email) => (
          <Card key={email.id} size="sm" className="shadow-none">
            <CardContent className="flex items-start justify-between gap-4 pt-6">
              <div className="min-w-0">
                <p className="font-medium">{email.subject}</p>
                <p className="text-sm text-muted-foreground">
                  {email.from} → {email.to}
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
        <Card size="sm" className="shadow-none">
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

      <TabsContent value="notes" className="mt-4 space-y-4">
        <Card size="sm" className="shadow-none">
          <CardHeader>
            <CardTitle>Add Note</CardTitle>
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
        {detail.notes.map((note) => (
          <Card key={note.id} size="sm" className="shadow-none">
            <CardHeader className="pb-2">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-base">{note.title}</CardTitle>
                {note.pinned ? <Badge>Pinned</Badge> : null}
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
      </TabsContent>
    </Tabs>
  )
}

export function OrganizationAnalyticsSection({
  organization,
  detail,
}: {
  organization: Organization
  detail: OrganizationDetailData
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <Card size="sm" className="shadow-none">
          <CardHeader>
            <CardTitle>Monthly Interactions</CardTitle>
            <p className="text-sm text-muted-foreground">
              Emails, meetings, and calls over time
            </p>
          </CardHeader>
          <CardContent>
            <ChartContainer config={interactionChartConfig} className="h-[220px] w-full">
              <BarChart data={detail.monthlyInteractions} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="emails" fill="var(--color-emails)" radius={4} />
                <Bar dataKey="meetings" fill="var(--color-meetings)" radius={4} />
                <Bar dataKey="calls" fill="var(--color-calls)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card size="sm" className="shadow-none">
          <CardHeader>
            <CardTitle>Contact Growth</CardTitle>
            <p className="text-sm text-muted-foreground">
              Known contacts at {organization.name}
            </p>
          </CardHeader>
          <CardContent>
            <ChartContainer config={growthChartConfig} className="h-[220px] w-full">
              <LineChart data={detail.contactGrowth} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} width={30} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="contacts"
                  stroke="var(--color-contacts)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card size="sm" className="shadow-none">
        <CardHeader>
          <CardTitle>Opportunity Pipeline</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={pipelineChartConfig} className="h-[200px] w-full">
            <BarChart data={detail.pipeline} layout="vertical" accessibilityLayer>
              <CartesianGrid horizontal={false} />
              <XAxis type="number" tickLine={false} axisLine={false} />
              <YAxis
                type="category"
                dataKey="stage"
                tickLine={false}
                axisLine={false}
                width={100}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="count" fill="var(--color-count)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card size="sm" className="shadow-none">
        <CardHeader>
          <CardTitle>Related Organizations</CardTitle>
          <p className="text-sm text-muted-foreground">
            Partners, subsidiaries, and similar companies
          </p>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          {detail.relatedOrganizations.map((related) => (
            <div
              key={related.id}
              className="flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium">{related.name}</p>
                <p className="text-xs text-muted-foreground">
                  {related.relationship} · {related.type}
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                nativeButton={false}
                render={<Link href={`/organizations/${related.id}`} />}
              >
                View
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
