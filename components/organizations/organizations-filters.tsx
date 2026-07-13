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
  commodityFocusOptions,
  defaultOrganizationFilters,
  organizationStatuses,
  organizationTypes,
  relationshipHealthLevels,
  type OrganizationFilters,
} from "@/lib/types/organization"
import {
  BookmarkIcon,
  ListFilterIcon,
  RotateCcwIcon,
  SearchIcon,
  XIcon,
} from "lucide-react"

type OrganizationsFiltersProps = {
  filters: OrganizationFilters
  onChange: (filters: OrganizationFilters) => void
  owners: string[]
  industries: string[]
  countries: string[]
  tags: string[]
  endActions?: React.ReactNode
}

const filterLabels: Partial<Record<keyof OrganizationFilters, string>> = {
  type: "Organization Type",
  industry: "Industry",
  commodityFocus: "Commodity Focus",
  country: "Country",
  owner: "Owner",
  status: "Status",
  tags: "Tags",
  openOpportunities: "Open Opportunities",
  relationshipHealth: "Relationship Health",
  lastInteraction: "Last Interaction",
}

function countModalFilters(filters: OrganizationFilters) {
  return Object.keys(filterLabels).filter((key) => {
    const value = filters[key as keyof OrganizationFilters]
    return value !== "all"
  }).length
}

function FilterField({
  id,
  label,
  value,
  onValueChange,
  options,
  allLabel = "All",
}: {
  id: string
  label: string
  value: string
  onValueChange: (value: string | null) => void
  options: readonly string[] | string[]
  allLabel?: string
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger id={id} className="w-full">
          <SelectValue placeholder={allLabel} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="all">{allLabel}</SelectItem>
            {options.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}

export function OrganizationsFilters({
  filters,
  onChange,
  owners,
  industries,
  countries,
  tags,
  endActions,
}: OrganizationsFiltersProps) {
  const [open, setOpen] = React.useState(false)
  const [draft, setDraft] = React.useState<OrganizationFilters>(filters)
  const activeFilterCount = countModalFilters(filters)

  React.useEffect(() => {
    if (open) setDraft(filters)
  }, [open, filters])

  function updateDraft<K extends keyof OrganizationFilters>(
    key: K,
    value: OrganizationFilters[K]
  ) {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  function applyFilters() {
    onChange({ ...filters, ...draft })
    setOpen(false)
  }

  function resetFilters() {
    onChange(defaultOrganizationFilters)
    setDraft(defaultOrganizationFilters)
    setOpen(false)
  }

  function clearFilter(key: keyof OrganizationFilters) {
    onChange({ ...filters, [key]: "all" })
  }

  const activeChips = (
    Object.keys(filterLabels) as Array<keyof OrganizationFilters>
  ).filter((key) => filters[key] !== "all")

  return (
    <div className="space-y-3">
      <div className="flex min-w-0 flex-wrap items-center gap-3">
        <div className="relative w-full min-w-[12rem] max-w-xs sm:max-w-sm">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={filters.search}
            onChange={(event) =>
              onChange({ ...filters, search: event.target.value })
            }
            placeholder="Search by company name..."
            className="rounded-xl pl-9"
          />
        </div>

        <div className="ml-auto flex shrink-0 flex-wrap items-center justify-end gap-2">
          <Button variant="outline" onClick={() => setOpen(true)}>
            <ListFilterIcon data-icon="inline-start" />
            Filters
            {activeFilterCount > 0 ? (
              <Badge variant="secondary" className="ml-1 rounded-full px-2">
                {activeFilterCount}
              </Badge>
            ) : null}
          </Button>
          <Button variant="outline" onClick={resetFilters}>
            <RotateCcwIcon data-icon="inline-start" />
            Reset Filters
          </Button>
          <Button
            variant="outline"
            onClick={() => toast.success("View saved")}
          >
            <BookmarkIcon data-icon="inline-start" />
            Save View
          </Button>
          {endActions}
        </div>
      </div>

      {activeChips.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">Active filters:</span>
          {activeChips.map((key) => (
            <Badge
              key={key}
              variant="outline"
              className="gap-1 rounded-full pr-1 font-normal"
            >
              {filterLabels[key]}: {String(filters[key])}
              <button
                type="button"
                className="rounded-full p-0.5 hover:bg-muted"
                onClick={() => clearFilter(key)}
                aria-label={`Remove ${filterLabels[key]} filter`}
              >
                <XIcon className="size-3" />
              </button>
            </Badge>
          ))}
        </div>
      ) : null}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Filter organizations</DialogTitle>
            <DialogDescription>
              Narrow the list by type, industry, commodity focus, and more.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 sm:grid-cols-2">
            <FilterField
              id="modal-type"
              label="Organization Type"
              value={draft.type}
              onValueChange={(value) => updateDraft("type", value ?? "all")}
              options={organizationTypes}
            />
            <FilterField
              id="modal-industry"
              label="Industry"
              value={draft.industry}
              onValueChange={(value) => updateDraft("industry", value ?? "all")}
              options={industries}
            />
            <FilterField
              id="modal-commodity"
              label="Commodity Focus"
              value={draft.commodityFocus}
              onValueChange={(value) =>
                updateDraft("commodityFocus", value ?? "all")
              }
              options={commodityFocusOptions}
            />
            <FilterField
              id="modal-country"
              label="Country"
              value={draft.country}
              onValueChange={(value) => updateDraft("country", value ?? "all")}
              options={countries}
            />
            <FilterField
              id="modal-owner"
              label="Owner"
              value={draft.owner}
              onValueChange={(value) => updateDraft("owner", value ?? "all")}
              options={owners}
            />
            <FilterField
              id="modal-status"
              label="Status"
              value={draft.status}
              onValueChange={(value) => updateDraft("status", value ?? "all")}
              options={organizationStatuses}
            />
            <FilterField
              id="modal-tags"
              label="Tags"
              value={draft.tags}
              onValueChange={(value) => updateDraft("tags", value ?? "all")}
              options={tags}
            />
            <FilterField
              id="modal-open-opp"
              label="Open Opportunities"
              value={draft.openOpportunities}
              onValueChange={(value) =>
                updateDraft("openOpportunities", value ?? "all")
              }
              options={["yes", "no"]}
              allLabel="Any"
            />
            <FilterField
              id="modal-health"
              label="Relationship Health"
              value={draft.relationshipHealth}
              onValueChange={(value) =>
                updateDraft("relationshipHealth", value ?? "all")
              }
              options={relationshipHealthLevels}
            />
            <FilterField
              id="modal-last-interaction"
              label="Last Interaction"
              value={draft.lastInteraction}
              onValueChange={(value) =>
                updateDraft("lastInteraction", value ?? "all")
              }
              options={[
                "Today",
                "Yesterday",
                "2 days ago",
                "1 week ago",
                "2 weeks ago",
                "1 month ago",
              ]}
            />
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={resetFilters}>
              Reset Filters
            </Button>
            <Button onClick={applyFilters}>Apply filters</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
