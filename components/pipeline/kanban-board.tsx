"use client"

import * as React from "react"
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core"

import { KanbanColumn } from "@/components/pipeline/kanban-column"
import { OpportunityCard } from "@/components/pipeline/opportunity-card"
import { groupByStage } from "@/lib/pipeline-utils"
import {
  opportunityStages,
  type Opportunity,
  type OpportunityStage,
} from "@/lib/types/opportunity"

export function KanbanBoard({
  opportunities,
  onStageChange,
  onCardClick,
}: {
  opportunities: Opportunity[]
  onStageChange: (id: string, stage: OpportunityStage) => void
  onCardClick: (opportunity: Opportunity) => void
}) {
  const [activeId, setActiveId] = React.useState<string | null>(null)
  const grouped = groupByStage(opportunities)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  )

  const activeOpportunity = activeId
    ? opportunities.find((o) => o.id === activeId)
    : null

  function handleDragStart(event: DragStartEvent) {
    setActiveId(String(event.active.id))
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    setActiveId(null)

    if (!over) return

    const newStage = over.id as OpportunityStage
    if (!opportunityStages.includes(newStage)) return

    const opp = opportunities.find((o) => o.id === active.id)
    if (!opp || opp.stage === newStage) return

    onStageChange(String(active.id), newStage)
  }

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-3 overflow-x-auto pb-2">
        {opportunityStages.map((stage) => (
          <KanbanColumn
            key={stage}
            stage={stage}
            opportunities={grouped[stage]}
            onCardClick={onCardClick}
          />
        ))}
      </div>

      <DragOverlay>
        {activeOpportunity ? (
          <OpportunityCard
            opportunity={activeOpportunity}
            onClick={() => {}}
            isDragOverlay
          />
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
