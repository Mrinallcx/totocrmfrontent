"use client"

import Link from "next/link"
import { toast } from "sonner"

import { PriorityBadge, StageBadge } from "@/components/opportunities/opportunity-badges"
import { useScheduleMeetingDialog } from "@/components/calendar/schedule-meeting-dialog"
import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import type { Opportunity } from "@/lib/types/opportunity"
import {
  ArrowRightLeftIcon,
  CalendarIcon,
  ExternalLinkIcon,
  MailIcon,
} from "lucide-react"

function getInitials(name: string) {
  return name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase()
}

export function PipelineDrawer({
  opportunity,
  open,
  onOpenChange,
  onMoveStage,
}: {
  opportunity: Opportunity | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onMoveStage: () => void
}) {
  const { openScheduleMeeting, dialog: scheduleDialog } =
    useScheduleMeetingDialog(
      opportunity
        ? {
            title: `${opportunity.organization} — ${opportunity.name}`,
            description: `Opportunity: ${opportunity.name}`,
          }
        : undefined
    )

  if (!opportunity) return null

  return (
    <>
      {scheduleDialog}
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-md">
          <SheetHeader>
            <SheetTitle className="text-left">{opportunity.name}</SheetTitle>
            <SheetDescription className="text-left">
              {opportunity.organization}
            </SheetDescription>
          </SheetHeader>

          <div className="mt-4 space-y-5 px-1">
            <div className="flex items-center gap-3">
              <Avatar className="size-12 rounded-xl">
                <AvatarFallback className="rounded-xl">
                  {getInitials(opportunity.organization)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{opportunity.organization}</p>
                <p className="text-sm text-muted-foreground">{opportunity.owner}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <StageBadge stage={opportunity.stage} />
              <PriorityBadge priority={opportunity.priority} />
              <Badge variant="outline">{opportunity.commodity}</Badge>
              <Badge variant="outline">{opportunity.dealHealth}</Badge>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border p-3">
                <p className="text-xs text-muted-foreground">Deal value</p>
                <p className="font-semibold">{opportunity.dealSize}</p>
              </div>
              <div className="rounded-lg border p-3">
                <p className="text-xs text-muted-foreground">Expected fee</p>
                <p className="font-semibold">{opportunity.expectedFee}</p>
              </div>
              <div className="rounded-lg border p-3">
                <p className="text-xs text-muted-foreground">Expected close</p>
                <p className="font-semibold">{opportunity.expectedClose}</p>
              </div>
              <div className="rounded-lg border p-3">
                <p className="text-xs text-muted-foreground">Probability</p>
                <p className="font-semibold">{opportunity.probability}%</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Close probability</span>
                <span>{opportunity.probability}%</span>
              </div>
              <Progress value={opportunity.probability} className="h-2" />
            </div>

            <Separator />

            <div className="space-y-3">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Next task</p>
                <p className="mt-1 text-sm">{opportunity.nextTask}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  Upcoming meeting
                </p>
                <p className="mt-1 text-sm">{opportunity.upcomingMeeting}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Latest note</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {opportunity.latestNote}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button
                size="sm"
                nativeButton={false}
                render={<Link href={`/opportunities/${opportunity.id}`} />}
              >
                <ExternalLinkIcon data-icon="inline-start" />
                Open details
              </Button>
              <Button size="sm" variant="outline" onClick={() => openScheduleMeeting()}>
                <CalendarIcon data-icon="inline-start" />
                Schedule meeting
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => toast.message("Compose email")}
              >
                <MailIcon data-icon="inline-start" />
                Send email
              </Button>
              <Button size="sm" variant="outline" onClick={onMoveStage}>
                <ArrowRightLeftIcon data-icon="inline-start" />
                Move stage
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
