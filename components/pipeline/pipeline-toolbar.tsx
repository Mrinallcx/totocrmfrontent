"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { getOpportunityFilterOptions } from "@/lib/data/opportunities"
import {
  defaultOpportunityFilters,
  opportunityStages,
  type Opportunity,
  type OpportunityFilters,
  type PipelineSort,
  type PipelineView,
} from "@/lib/types/opportunity"
import {
  Columns3Icon,
  GanttChartIcon,
  LayoutGridIcon,
  SearchIcon,
} from "lucide-react"

export function PipelineToolbar({
  opportunities,
  filters,
  onFiltersChange,
  sort,
  onSortChange,
  view,
  onViewChange,
}: {
  opportunities: Opportunity[]
  filters: OpportunityFilters
  onFiltersChange: (filters: OpportunityFilters) => void
  sort: PipelineSort
  onSortChange: (sort: PipelineSort) => void
  view: PipelineView
  onViewChange: (view: PipelineView) => void
}) {
  const options = getOpportunityFilterOptions(opportunities)

  function update<K extends keyof OpportunityFilters>(
    key: K,
    value: OpportunityFilters[K]
  ) {
    onFiltersChange({ ...filters, [key]: value })
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative min-w-0 flex-1 sm:max-w-sm">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={filters.search}
            onChange={(e) => update("search", e.target.value)}
            placeholder="Search..."
            className="h-9 border-0 bg-muted/50 pl-9 shadow-none"
          />
        </div>

        <ToggleGroup
          value={[view]}
          onValueChange={(v) => v[0] && onViewChange(v[0] as PipelineView)}
          variant="outline"
          size="sm"
          spacing={0}
        >
          <ToggleGroupItem value="kanban" className="h-8 px-3 text-xs">
            <LayoutGridIcon className="size-3.5" />
            Kanban
          </ToggleGroupItem>
          <ToggleGroupItem value="table" className="h-8 px-3 text-xs">
            <Columns3Icon className="size-3.5" />
            Table
          </ToggleGroupItem>
          <ToggleGroupItem value="timeline" className="h-8 px-3 text-xs">
            <GanttChartIcon className="size-3.5" />
            Timeline
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Select value={filters.owner} onValueChange={(v) => v && update("owner", v)}>
          <SelectTrigger className="h-8 w-auto min-w-[110px] border-0 bg-muted/50 text-xs shadow-none">
            <SelectValue placeholder="Owner" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All owners</SelectItem>
            {options.owners.map((o) => (
              <SelectItem key={o} value={o}>
                {o}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.stage} onValueChange={(v) => v && update("stage", v)}>
          <SelectTrigger className="h-8 w-auto min-w-[110px] border-0 bg-muted/50 text-xs shadow-none">
            <SelectValue placeholder="Stage" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All stages</SelectItem>
            {opportunityStages.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.commodity}
          onValueChange={(v) => v && update("commodity", v)}
        >
          <SelectTrigger className="h-8 w-auto min-w-[120px] border-0 bg-muted/50 text-xs shadow-none">
            <SelectValue placeholder="Commodity" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All commodities</SelectItem>
            {options.commodities.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={sort} onValueChange={(v) => v && onSortChange(v as PipelineSort)}>
          <SelectTrigger className="h-8 w-auto min-w-[130px] border-0 bg-muted/50 text-xs shadow-none">
            <SelectValue placeholder="Sort" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="highest-value">Highest value</SelectItem>
            <SelectItem value="highest-probability">Highest probability</SelectItem>
            <SelectItem value="recently-updated">Recently updated</SelectItem>
            <SelectItem value="expected-close">Expected close</SelectItem>
          </SelectContent>
        </Select>

        <Button
          size="sm"
          variant="ghost"
          className="h-8 text-xs"
          onClick={() => onFiltersChange(defaultOpportunityFilters)}
        >
          Reset
        </Button>
      </div>
    </div>
  )
}
