"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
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

export function PipelineFilters({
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
    <div className="space-y-3 rounded-xl border bg-card p-3 md:p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative min-w-0 flex-1">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={filters.search}
            onChange={(e) => update("search", e.target.value)}
            placeholder="Search opportunity, organization, owner..."
            className="h-8 pl-8"
          />
        </div>

        <ToggleGroup
          value={[view]}
          onValueChange={(v) => v[0] && onViewChange(v[0] as PipelineView)}
          variant="outline"
          size="sm"
          spacing={0}
        >
          <ToggleGroupItem value="kanban" className="h-8 gap-1.5 px-3 text-xs">
            <LayoutGridIcon className="size-3.5" />
            Kanban
          </ToggleGroupItem>
          <ToggleGroupItem value="table" className="h-8 gap-1.5 px-3 text-xs">
            <Columns3Icon className="size-3.5" />
            Table
          </ToggleGroupItem>
          <ToggleGroupItem value="timeline" className="h-8 gap-1.5 px-3 text-xs">
            <GanttChartIcon className="size-3.5" />
            Timeline
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 xl:grid-cols-8">
        <FilterSelect
          label="Owner"
          value={filters.owner}
          onChange={(v) => update("owner", v)}
          options={options.owners}
        />
        <FilterSelect
          label="Stage"
          value={filters.stage}
          onChange={(v) => update("stage", v)}
          options={[...opportunityStages]}
        />
        <FilterSelect
          label="Commodity"
          value={filters.commodity}
          onChange={(v) => update("commodity", v)}
          options={options.commodities}
        />
        <FilterSelect
          label="Country"
          value={filters.country}
          onChange={(v) => update("country", v)}
          options={options.countries}
        />
        <FilterSelect
          label="Priority"
          value={filters.priority}
          onChange={(v) => update("priority", v)}
          options={["High", "Medium", "Low"]}
        />
        <FilterSelect
          label="Probability"
          value={filters.probability}
          onChange={(v) => update("probability", v)}
          options={[
            { value: "high", label: "High (70%+)" },
            { value: "medium", label: "Medium (40-69%)" },
            { value: "low", label: "Low (<40%)" },
          ]}
          useObjectOptions
        />
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground">Sort</Label>
          <Select value={sort} onValueChange={(v) => v && onSortChange(v as PipelineSort)}>
            <SelectTrigger className="h-8 w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="highest-value">Highest Value</SelectItem>
              <SelectItem value="highest-probability">Highest Probability</SelectItem>
              <SelectItem value="recently-updated">Recently Updated</SelectItem>
              <SelectItem value="expected-close">Expected Close</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-end">
          <Button
            size="sm"
            variant="outline"
            className="h-8 w-full"
            onClick={() => onFiltersChange(defaultOpportunityFilters)}
          >
            Reset filters
          </Button>
        </div>
      </div>
    </div>
  )
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
  useObjectOptions,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: string[] | { value: string; label: string }[]
  useObjectOptions?: boolean
}) {
  return (
    <div className="space-y-1">
      <Label className="text-xs text-muted-foreground">{label}</Label>
      <Select value={value} onValueChange={(v) => v && onChange(v)}>
        <SelectTrigger className="h-8 w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="all">All</SelectItem>
            {useObjectOptions
              ? (options as { value: string; label: string }[]).map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))
              : (options as string[]).map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}
