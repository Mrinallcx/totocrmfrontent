"use client"

import * as React from "react"
import Link from "next/link"
import { toast } from "sonner"
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"

import { RelationshipScore } from "@/components/contacts/relationship-score"
import { OpportunityActivityTimeline } from "@/components/opportunities/detail/opportunity-activity-timeline"
import { StageBadge } from "@/components/opportunities/opportunity-badges"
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
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import type { Opportunity } from "@/lib/types/opportunity"
import type { MeddicStatus, OpportunityDetailData } from "@/lib/types/opportunity-detail"
import {
  CalendarIcon,
  ClockIcon,
  DownloadIcon,
  HandshakeIcon,
  MessageCircleIcon,
  PercentIcon,
  PlusIcon,
  SparklesIcon,
  TargetIcon,
  UploadIcon,
  UsersIcon,
} from "lucide-react"

function getInitials(name: string) {
  return name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase()
}

const meddicStatusStyles: Record<MeddicStatus, string> = {
  Completed: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Pending: "border-amber-200 bg-amber-50 text-amber-700",
  Missing: "border-rose-200 bg-rose-50 text-rose-700",
}

function DealOverviewCard({ opportunity }: { opportunity: Opportunity }) {
  const stats = [
    { label: "Current Stage", value: opportunity.stage, icon: TargetIcon },
    { label: "Deal Size", value: opportunity.dealSize, icon: HandshakeIcon },
    { label: "Expected Fee", value: opportunity.expectedFee, icon: SparklesIcon },
    { label: "Probability", value: `${opportunity.probability}%`, icon: PercentIcon },
    { label: "Expected Close", value: opportunity.expectedClose, icon: CalendarIcon },
    { label: "Commodity", value: opportunity.commodity, icon: TargetIcon },
    { label: "Owner", value: opportunity.owner, icon: UsersIcon },
  ]

  return (
    <Card size="sm" className="shadow-none">
      <CardHeader className="pb-2"><CardTitle>Deal Overview</CardTitle></CardHeader>
      <CardContent>
        <div className="mb-4 flex items-center gap-2">
          <StageBadge stage={opportunity.stage} />
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {stats.slice(1).map((s) => (
            <div key={s.label} className="flex items-start gap-2 rounded-lg border px-3 py-2.5">
              <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted">
                <s.icon className="size-3.5 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="mt-0.5 text-sm font-medium">{s.value}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function MeddicSection({ detail }: { detail: OpportunityDetailData }) {
  return (
    <Card size="sm" className="shadow-none">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2">
          <CardTitle>MEDDIC</CardTitle>
          <Badge variant="outline" className="tabular-nums">{detail.meddicScore}% complete</Badge>
        </div>
        <Progress value={detail.meddicScore} className="mt-2 h-2" />
      </CardHeader>
      <CardContent className="grid gap-2 sm:grid-cols-2">
        {detail.meddic.map((field) => (
          <div key={field.key} className="rounded-lg border px-3 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium">{field.label}</p>
              <Badge variant="outline" className={cn("text-xs font-normal", meddicStatusStyles[field.status])}>
                {field.status}
              </Badge>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{field.notes}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

const probChartConfig = { probability: { label: "Probability", color: "var(--chart-1)" } } satisfies ChartConfig
const activityChartConfig = { count: { label: "Activities", color: "var(--chart-2)" } } satisfies ChartConfig

export function OpportunityDetailTabs({
  opportunity,
  detail,
}: {
  opportunity: Opportunity
  detail: OpportunityDetailData
}) {
  return (
    <Tabs defaultValue="overview" className="min-w-0">
      <div className="overflow-x-auto rounded-xl border bg-muted/40 p-1">
        <TabsList className="h-9 w-max min-w-full justify-start bg-transparent">
          {["overview", "activity", "meetings", "documents", "notes", "emails", "tasks", "meddic"].map((t) => (
            <TabsTrigger key={t} value={t} className="capitalize">{t === "meddic" ? "MEDDIC" : t}</TabsTrigger>
          ))}
        </TabsList>
      </div>

      <TabsContent value="overview" className="mt-4 space-y-4">
        <Card size="sm" className="shadow-none">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2"><SparklesIcon className="size-4 text-muted-foreground" />AI Deal Summary</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm leading-relaxed text-muted-foreground">{detail.aiSummary}</p></CardContent>
        </Card>
        <DealOverviewCard opportunity={opportunity} />
        <Card size="sm" className="shadow-none">
          <CardHeader className="pb-2"><CardTitle>Decision Makers</CardTitle></CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {detail.decisionMakers.map((dm) => (
              <div key={dm.id} className="flex items-center justify-between gap-3 rounded-lg border p-3">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar className="size-9 rounded-lg"><AvatarFallback className="rounded-lg text-xs">{getInitials(dm.name)}</AvatarFallback></Avatar>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{dm.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{dm.title}</p>
                    <p className="text-xs text-muted-foreground">{dm.buyerRole}</p>
                    <RelationshipScore score={dm.relationshipScore} />
                  </div>
                </div>
                <Button size="sm" variant="outline" nativeButton={false} render={<Link href={`/contacts/${dm.contactId}`} />}>Open Contact</Button>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card size="sm" className="shadow-none">
          <CardHeader className="pb-2"><CardTitle>Recent Activity</CardTitle></CardHeader>
          <CardContent><OpportunityActivityTimeline activities={detail.activities.slice(0, 5)} /></CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="activity" className="mt-4">
        <Card size="sm" className="shadow-none">
          <CardHeader><CardTitle>Activity Timeline</CardTitle></CardHeader>
          <CardContent><OpportunityActivityTimeline activities={detail.activities} /></CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="tasks" className="mt-4 space-y-4">
        <div className="flex justify-end">
          <Button size="sm" onClick={() => toast.message("Add task")}><PlusIcon data-icon="inline-start" />Add Task</Button>
        </div>
        <Card size="sm" className="shadow-none">
          <CardContent className="overflow-x-auto pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Task</TableHead><TableHead>Owner</TableHead><TableHead>Due Date</TableHead><TableHead>Priority</TableHead><TableHead>Status</TableHead><TableHead />
                </TableRow>
              </TableHeader>
              <TableBody>
                {detail.tasks.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell className="font-medium">{t.title}</TableCell>
                    <TableCell>{t.owner}</TableCell>
                    <TableCell>{t.dueDate}</TableCell>
                    <TableCell><Badge variant="outline">{t.priority}</Badge></TableCell>
                    <TableCell>{t.status}</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="ghost">Complete</Button>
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
          <Button size="sm" onClick={() => toast.message("Schedule meeting")}><CalendarIcon data-icon="inline-start" />Schedule Meeting</Button>
        </div>
        {detail.meetings.map((m) => (
          <Card key={m.id} size="sm" className="shadow-none">
            <CardHeader>
              <div className="flex items-center justify-between"><CardTitle className="text-base">{m.name}</CardTitle><Badge variant="outline">{m.status}</Badge></div>
              <p className="text-sm text-muted-foreground">{m.date} · {m.time}</p>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p><span className="text-muted-foreground">Participants: </span>{m.participants.join(", ")}</p>
              {m.notes && <p className="text-muted-foreground">{m.notes}</p>}
              {m.actionItems?.map((item) => <p key={item} className="text-muted-foreground">• {item}</p>)}
            </CardContent>
          </Card>
        ))}
      </TabsContent>

      <TabsContent value="emails" className="mt-4 space-y-4">
        <div className="flex gap-2">
          <Button size="sm" onClick={() => toast.message("Compose")}>Compose</Button>
          <Button size="sm" variant="outline">Reply Draft</Button>
          <Button size="sm" variant="outline">Open Gmail</Button>
        </div>
        {detail.emails.map((e) => (
          <Card key={e.id} size="sm" className="shadow-none">
            <CardContent className="flex items-start justify-between gap-4 pt-6">
              <div>
                <p className="font-medium">{e.subject}</p>
                <p className="text-sm text-muted-foreground">{e.from} → {e.to}</p>
                <p className="text-xs text-muted-foreground">{e.date}</p>
              </div>
              <Badge variant="outline">{e.status}</Badge>
            </CardContent>
          </Card>
        ))}
      </TabsContent>

      <TabsContent value="documents" className="mt-4 space-y-4">
        <Button size="sm" onClick={() => toast.message("Upload")}><UploadIcon data-icon="inline-start" />Upload Files</Button>
        <Card size="sm" className="shadow-none">
          <CardContent className="overflow-x-auto pt-6">
            <Table>
              <TableHeader>
                <TableRow><TableHead>File</TableHead><TableHead>Type</TableHead><TableHead>Uploaded</TableHead><TableHead>Size</TableHead><TableHead /></TableRow>
              </TableHeader>
              <TableBody>
                {detail.documents.map((d) => (
                  <TableRow key={d.id}>
                    <TableCell className="font-medium">{d.name}</TableCell>
                    <TableCell>{d.type}</TableCell>
                    <TableCell>{d.uploadedAt}</TableCell>
                    <TableCell>{d.size}</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="ghost">Preview</Button>
                      <Button size="sm" variant="ghost"><DownloadIcon /></Button>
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
          <CardHeader><CardTitle>Add Note</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <Input placeholder="Note title" />
            <textarea className="min-h-28 w-full rounded-xl border bg-background px-3 py-2 text-sm ring-1 ring-foreground/10 outline-none" placeholder="Write an internal note... Use @ for mentions." />
            <Button size="sm" onClick={() => toast.success("Note saved")}>Save Note</Button>
          </CardContent>
        </Card>
        {detail.notes.map((n) => (
          <Card key={n.id} size="sm" className="shadow-none">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <CardTitle className="text-base">{n.title}</CardTitle>
                {n.pinned ? <Badge>Pinned</Badge> : null}
              </div>
              <p className="text-xs text-muted-foreground">{n.author} · {n.date}</p>
            </CardHeader>
            <CardContent><p className="text-sm text-muted-foreground">{n.content}</p></CardContent>
          </Card>
        ))}
      </TabsContent>

      <TabsContent value="meddic" className="mt-4">
        <MeddicSection detail={detail} />
      </TabsContent>
    </Tabs>
  )
}

export function OpportunityBottomSection({
  opportunity,
  detail,
}: {
  opportunity: Opportunity
  detail: OpportunityDetailData
}) {
  return (
    <div className="space-y-4">
      <Card size="sm" className="shadow-none">
        <CardHeader><CardTitle>Pipeline History</CardTitle></CardHeader>
        <CardContent>
          <div className="flex flex-col gap-0">
            {detail.pipelineHistory.map((entry, i) => (
              <div key={entry.stage} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="flex size-8 items-center justify-center rounded-full border bg-muted text-xs font-medium">{i + 1}</div>
                  {i < detail.pipelineHistory.length - 1 ? <div className="w-px flex-1 bg-border" /> : null}
                </div>
                <div className="min-w-0 flex-1 pb-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <StageBadge stage={entry.stage} />
                    <span className="text-xs text-muted-foreground">{entry.date}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{entry.owner} · {entry.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card size="sm" className="shadow-none">
          <CardHeader>
            <CardTitle>Deal Analytics</CardTitle>
            <p className="text-sm text-muted-foreground">Deal health: {detail.dealHealth}% · {detail.meetingCount} meetings · {detail.emailCount} emails · {detail.taskCompletion}% tasks done</p>
          </CardHeader>
          <CardContent>
            <ChartContainer config={probChartConfig} className="h-[200px] w-full">
              <LineChart data={detail.probabilityTrend} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} width={30} domain={[0, 100]} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="probability" stroke="var(--color-probability)" strokeWidth={2} dot={false} />
              </LineChart>
            </ChartContainer>
            <p className="mt-2 text-xs text-muted-foreground">Probability trend</p>
          </CardContent>
        </Card>

        <Card size="sm" className="shadow-none">
          <CardHeader><CardTitle>Activity Trend</CardTitle></CardHeader>
          <CardContent>
            <ChartContainer config={activityChartConfig} className="h-[200px] w-full">
              <BarChart data={detail.activityTrend} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="count" fill="var(--color-count)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
