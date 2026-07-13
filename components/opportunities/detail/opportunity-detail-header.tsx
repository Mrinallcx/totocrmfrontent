"use client"

import Link from "next/link"
import { toast } from "sonner"

import { useScheduleMeetingDialog } from "@/components/calendar/schedule-meeting-dialog"
import { PriorityBadge, StageBadge } from "@/components/opportunities/opportunity-badges"
import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Opportunity } from "@/lib/types/opportunity"
import {
  ArrowLeftIcon,
  ArrowRightLeftIcon,
  CalendarIcon,
  EllipsisVerticalIcon,
  MailIcon,
  PencilIcon,
  ShareIcon,
  StickyNoteIcon,
} from "lucide-react"

function getInitials(name: string) {
  return name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase()
}

export function OpportunityDetailHeader({ opportunity }: { opportunity: Opportunity }) {
  const { openScheduleMeeting, dialog: scheduleMeetingDialog } =
    useScheduleMeetingDialog({
      title: `${opportunity.organization} — ${opportunity.name}`,
      description: `Opportunity: ${opportunity.name}\nStage: ${opportunity.stage}`,
    })

  return (
    <div className="space-y-4">
      {scheduleMeetingDialog}
      <Button variant="ghost" size="sm" className="-ml-2 h-8 w-fit px-2" nativeButton={false} render={<Link href="/opportunities" />}>
        <ArrowLeftIcon data-icon="inline-start" />
        Back to Pipeline
      </Button>

      <div className="flex flex-col gap-4 rounded-xl border bg-card p-4 md:flex-row md:items-center md:justify-between md:p-5">
        <div className="flex min-w-0 items-center gap-4">
          <Avatar className="size-14 shrink-0 rounded-xl">
            <AvatarFallback className="rounded-xl text-base">{getInitials(opportunity.organization)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 space-y-1.5">
            <h1 className="text-xl font-semibold tracking-tight md:text-2xl">{opportunity.name}</h1>
            <Button variant="link" className="h-auto p-0 text-sm" nativeButton={false} render={<Link href={`/organizations/${opportunity.organizationId}`} />}>
              {opportunity.organization}
            </Button>
            <div className="flex flex-wrap items-center gap-2">
              <StageBadge stage={opportunity.stage} />
              <PriorityBadge priority={opportunity.priority} />
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button size="sm" onClick={() => toast.message("Edit opportunity")}><PencilIcon data-icon="inline-start" />Edit</Button>
          <Button size="sm" variant="outline" onClick={() => toast.message("Move stage")}><ArrowRightLeftIcon data-icon="inline-start" />Move Stage</Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => openScheduleMeeting()}
          >
            <CalendarIcon />
          </Button>
          <Button size="sm" variant="outline" onClick={() => toast.message("Send email")}><MailIcon /></Button>
          <Button size="sm" variant="outline" onClick={() => toast.message("Add note")}><StickyNoteIcon /></Button>
          <Button size="sm" variant="outline" onClick={() => toast.message("Share")}><ShareIcon /></Button>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button size="sm" variant="outline" className="px-2" />}><EllipsisVerticalIcon /></DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Upload Document</DropdownMenuItem>
              <DropdownMenuItem>Add Task</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">Delete Opportunity</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  )
}
