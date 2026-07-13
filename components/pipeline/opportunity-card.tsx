"use client"

import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"
import { PriorityBadge } from "@/components/opportunities/opportunity-badges"
import type { Opportunity } from "@/lib/types/opportunity"
import { cn } from "@/lib/utils"
import { useDraggable } from "@dnd-kit/core"

function getInitials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

export function OpportunityCard({
  opportunity,
  onClick,
  isDragOverlay,
}: {
  opportunity: Opportunity
  onClick: () => void
  isDragOverlay?: boolean
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: opportunity.id,
      data: { opportunity },
    })

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined

  return (
    <div
      ref={isDragOverlay ? undefined : setNodeRef}
      style={isDragOverlay ? undefined : style}
      className={cn(
        "group rounded-lg border bg-card p-3 transition-colors",
        !isDragOverlay &&
          "cursor-grab hover:border-foreground/20 hover:bg-muted/30 active:cursor-grabbing",
        isDragging && !isDragOverlay && "opacity-40",
        isDragOverlay && "shadow-md"
      )}
      {...(isDragOverlay ? {} : { ...listeners, ...attributes })}
      onClick={(e) => {
        if (!isDragging) {
          e.stopPropagation()
          onClick()
        }
      }}
    >
      <div className="flex items-start gap-2">
        <Avatar className="size-7 shrink-0 rounded-md">
          <AvatarFallback className="rounded-md text-[10px]">
            {getInitials(opportunity.organization)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium leading-snug">
            {opportunity.name}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {opportunity.organization}
          </p>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-2 text-xs">
        <span className="font-medium tabular-nums">{opportunity.dealSize}</span>
        <span className="text-muted-foreground">{opportunity.probability}%</span>
      </div>

      <div className="mt-2 flex items-center justify-between gap-2">
        <PriorityBadge priority={opportunity.priority} />
        <span className="text-[11px] text-muted-foreground">{opportunity.owner}</span>
      </div>
    </div>
  )
}
