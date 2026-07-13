"use client"

import * as React from "react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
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
import {
  dealTypes,
  defaultOpportunityFilters,
  opportunityPriorities,
  opportunityStages,
  type OpportunityFilters,
} from "@/lib/types/opportunity"
import { ListFilterIcon, RotateCcwIcon, SearchIcon, XIcon } from "lucide-react"

const filterLabels: Partial<Record<keyof OpportunityFilters, string>> = {
  stage: "Stage",
  priority: "Priority",
  owner: "Owner",
  commodity: "Commodity",
  organization: "Organization",
  dealType: "Deal Type",
  status: "Status",
}

function FilterField({
  id,
  label,
  value,
  onValueChange,
  options,
}: {
  id: string
  label: string
  value: string
  onValueChange: (v: string | null) => void
  options: readonly string[] | string[]
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger id={id} className="w-full">
          <SelectValue placeholder="All" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="all">All</SelectItem>
            {options.map((o) => (
              <SelectItem key={o} value={o}>{o}</SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}

export function OpportunitiesFilters({
  filters,
  onChange,
  owners,
  organizations,
  commodities,
  endActions,
}: {
  filters: OpportunityFilters
  onChange: (f: OpportunityFilters) => void
  owners: string[]
  organizations: string[]
  commodities: string[]
  endActions?: React.ReactNode
}) {
  const [open, setOpen] = React.useState(false)
  const [draft, setDraft] = React.useState(filters)
  const activeCount = Object.keys(filterLabels).filter(
    (k) => filters[k as keyof OpportunityFilters] !== "all"
  ).length

  React.useEffect(() => {
    if (open) setDraft(filters)
  }, [open, filters])

  function apply() {
    onChange({ ...filters, ...draft })
    setOpen(false)
  }

  function reset() {
    onChange(defaultOpportunityFilters)
    setDraft(defaultOpportunityFilters)
    setOpen(false)
  }

  const chips = (Object.keys(filterLabels) as (keyof OpportunityFilters)[]).filter(
    (k) => filters[k] !== "all"
  )

  return (
    <div className="space-y-3">
      <div className="flex min-w-0 flex-wrap items-center gap-3">
        <div className="relative w-full min-w-[12rem] max-w-xs sm:max-w-sm">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            placeholder="Search opportunities..."
            className="rounded-xl pl-9"
          />
        </div>
        <div className="ml-auto flex shrink-0 flex-wrap items-center gap-2">
          <Button variant="outline" onClick={() => setOpen(true)}>
            <ListFilterIcon data-icon="inline-start" />
            Filters
            {activeCount > 0 ? (
              <Badge variant="secondary" className="ml-1 rounded-full px-2">
                {activeCount}
              </Badge>
            ) : null}
          </Button>
          <Button variant="outline" onClick={reset}>
            <RotateCcwIcon data-icon="inline-start" />
            Reset
          </Button>
          {endActions}
        </div>
      </div>

      {chips.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2">
          {chips.map((key) => (
            <Badge key={key} variant="outline" className="gap-1 rounded-full pr-1 font-normal">
              {filterLabels[key]}: {String(filters[key])}
              <button
                type="button"
                className="rounded-full p-0.5 hover:bg-muted"
                onClick={() => onChange({ ...filters, [key]: "all" })}
              >
                <XIcon className="size-3" />
              </button>
            </Badge>
          ))}
        </div>
      ) : null}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Filter opportunities</DialogTitle>
            <DialogDescription>Narrow by stage, priority, and more.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 sm:grid-cols-2">
            <FilterField id="f-stage" label="Stage" value={draft.stage} onValueChange={(v) => setDraft({ ...draft, stage: v ?? "all" })} options={opportunityStages} />
            <FilterField id="f-priority" label="Priority" value={draft.priority} onValueChange={(v) => setDraft({ ...draft, priority: v ?? "all" })} options={opportunityPriorities} />
            <FilterField id="f-owner" label="Owner" value={draft.owner} onValueChange={(v) => setDraft({ ...draft, owner: v ?? "all" })} options={owners} />
            <FilterField id="f-org" label="Organization" value={draft.organization} onValueChange={(v) => setDraft({ ...draft, organization: v ?? "all" })} options={organizations} />
            <FilterField id="f-commodity" label="Commodity" value={draft.commodity} onValueChange={(v) => setDraft({ ...draft, commodity: v ?? "all" })} options={commodities} />
            <FilterField id="f-type" label="Deal Type" value={draft.dealType} onValueChange={(v) => setDraft({ ...draft, dealType: v ?? "all" })} options={dealTypes} />
            <FilterField id="f-status" label="Status" value={draft.status} onValueChange={(v) => setDraft({ ...draft, status: v ?? "all" })} options={["Open", "Won", "Lost"]} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={reset}>Reset</Button>
            <Button onClick={apply}>Apply</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
