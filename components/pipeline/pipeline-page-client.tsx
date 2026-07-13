"use client"

import * as React from "react"
import { toast } from "sonner"

import { AddOpportunityDialog } from "@/components/opportunities/add-opportunity-dialog"
import { KanbanBoard } from "@/components/pipeline/kanban-board"
import { PipelineSummary } from "@/components/pipeline/pipeline-analytics"
import { PipelineDrawer } from "@/components/pipeline/pipeline-drawer"
import { PipelineHeader } from "@/components/pipeline/pipeline-header"
import { PipelineKpis } from "@/components/pipeline/pipeline-kpis"
import { PipelineTableView } from "@/components/pipeline/pipeline-table-view"
import { PipelineTimelineView } from "@/components/pipeline/pipeline-timeline-view"
import { PipelineToolbar } from "@/components/pipeline/pipeline-toolbar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { defaultOpportunities } from "@/lib/data/opportunities"
import { sortOpportunities } from "@/lib/pipeline-utils"
import {
  defaultOpportunityFilters,
  filterOpportunities,
  opportunityStages,
  type Opportunity,
  type OpportunityFilters,
  type OpportunityStage,
  type PipelineSort,
  type PipelineView,
} from "@/lib/types/opportunity"

const STORAGE_KEY = "toto-crm-opportunities"

function load(): Opportunity[] {
  if (typeof window === "undefined") return defaultOpportunities
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return defaultOpportunities
    const parsed = JSON.parse(stored) as Partial<Opportunity>[]
    if (!parsed.length) return defaultOpportunities
    return parsed.map((opp, index) => ({
      ...defaultOpportunities[index % defaultOpportunities.length],
      ...opp,
    })) as Opportunity[]
  } catch {
    return defaultOpportunities
  }
}

export function PipelinePageClient() {
  const [opportunities, setOpportunities] = React.useState(defaultOpportunities)
  const [filters, setFilters] = React.useState<OpportunityFilters>(
    defaultOpportunityFilters
  )
  const [sort, setSort] = React.useState<PipelineSort>("newest")
  const [view, setView] = React.useState<PipelineView>("kanban")
  const [selected, setSelected] = React.useState<Opportunity | null>(null)
  const [drawerOpen, setDrawerOpen] = React.useState(false)
  const [addOpen, setAddOpen] = React.useState(false)
  const [moveOpen, setMoveOpen] = React.useState(false)
  const [moveStage, setMoveStage] = React.useState<OpportunityStage>("Lead")
  const [hydrated, setHydrated] = React.useState(false)

  React.useEffect(() => {
    setOpportunities(load())
    setHydrated(true)
  }, [])

  React.useEffect(() => {
    if (hydrated) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(opportunities))
    }
  }, [opportunities, hydrated])

  const filtered = React.useMemo(() => {
    const result = filterOpportunities(opportunities, filters)
    return sortOpportunities(result, sort)
  }, [filters, opportunities, sort])

  function handleExport(data?: Opportunity[]) {
    const rows = data ?? filtered
    const headers = [
      "Opportunity",
      "Organization",
      "Stage",
      "Owner",
      "Commodity",
      "Deal Size",
      "Expected Fee",
      "Probability",
      "Priority",
      "Expected Close",
      "Status",
    ]
    const csv = [
      headers,
      ...rows.map((o) => [
        o.name,
        o.organization,
        o.stage,
        o.owner,
        o.commodity,
        o.dealSize,
        o.expectedFee,
        o.probability,
        o.priority,
        o.expectedClose,
        o.status,
      ]),
    ]
      .map((r) => r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(","))
      .join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "toto-crm-pipeline.csv"
    a.click()
    URL.revokeObjectURL(url)
    toast.success("Pipeline exported")
  }

  function handleStageChange(id: string, stage: OpportunityStage) {
    setOpportunities((current) =>
      current.map((opp) => {
        if (opp.id !== id) return opp
        const isWon = stage === "Mandate Signed"
        const isLost = stage === "Lost"
        return {
          ...opp,
          stage,
          status: isLost ? "Lost" : isWon ? "Won" : "Open",
          probability: isLost ? 0 : isWon ? 100 : opp.probability,
          lastUpdated: new Date().toISOString().split("T")[0],
          lastActivity: "Today",
        }
      })
    )
    toast.success(`Moved to ${stage}`)
  }

  function openPreview(opportunity: Opportunity) {
    setSelected(opportunity)
    setDrawerOpen(true)
  }

  function confirmMoveStage() {
    if (!selected) return
    handleStageChange(selected.id, moveStage)
    setSelected((current) =>
      current ? { ...current, stage: moveStage } : current
    )
    setMoveOpen(false)
  }

  if (!hydrated) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
        <div className="h-16 animate-pulse rounded-xl bg-muted/60" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-20 animate-pulse rounded-xl bg-muted/60" />
          ))}
        </div>
        <div className="h-96 animate-pulse rounded-xl bg-muted/60" />
      </div>
    )
  }

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-5 overflow-x-hidden p-4 md:p-6">
      <PipelineHeader
        onAddClick={() => setAddOpen(true)}
        onImportClick={() => toast.message("Import pipeline")}
        onExportClick={() => handleExport()}
      />

      <PipelineKpis opportunities={opportunities} />

      <PipelineToolbar
        opportunities={opportunities}
        filters={filters}
        onFiltersChange={setFilters}
        sort={sort}
        onSortChange={setSort}
        view={view}
        onViewChange={setView}
      />

      {view === "kanban" ? (
        <KanbanBoard
          opportunities={filtered}
          onStageChange={handleStageChange}
          onCardClick={openPreview}
        />
      ) : null}

      {view === "table" ? (
        <PipelineTableView
          opportunities={filtered}
          onRowClick={openPreview}
        />
      ) : null}

      {view === "timeline" ? (
        <PipelineTimelineView
          opportunities={filtered}
          onCardClick={openPreview}
        />
      ) : null}

      <PipelineSummary opportunities={filtered} />

      <PipelineDrawer
        opportunity={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        onMoveStage={() => {
          if (selected) {
            setMoveStage(selected.stage)
            setMoveOpen(true)
          }
        }}
      />

      <Dialog open={moveOpen} onOpenChange={setMoveOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Move stage</DialogTitle>
            <DialogDescription>
              Update the pipeline stage for {selected?.name}.
            </DialogDescription>
          </DialogHeader>
          <Select
            value={moveStage}
            onValueChange={(v) => v && setMoveStage(v as OpportunityStage)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {opportunityStages.map((stage) => (
                <SelectItem key={stage} value={stage}>
                  {stage}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <DialogFooter>
            <Button variant="outline" onClick={() => setMoveOpen(false)}>
              Cancel
            </Button>
            <Button onClick={confirmMoveStage}>Move stage</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AddOpportunityDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        existingOpportunities={opportunities}
        onAdd={setOpportunities}
      />
    </div>
  )
}
