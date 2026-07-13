"use client"

import * as React from "react"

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
  buyerRoles,
  commodities,
  contactCategories,
  countries,
  defaultContactFilters,
  followUpStatuses,
  type ContactFilters,
} from "@/lib/types/contact"
import { ListFilterIcon, RotateCcwIcon, SearchIcon, XIcon } from "lucide-react"

type ContactsFiltersProps = {
  filters: ContactFilters
  onChange: (filters: ContactFilters) => void
  owners: string[]
  organizations: string[]
  endActions?: React.ReactNode
}

const filterLabels: Partial<Record<keyof ContactFilters, string>> = {
  owner: "Owner",
  organization: "Organization",
  category: "Category",
  followUpStatus: "Follow-up Status",
  buyerRole: "Buyer Role",
  commodity: "Commodity",
  country: "Country",
  hasOpenOpportunity: "Open Opportunity",
}

function countModalFilters(filters: ContactFilters) {
  return Object.keys(filterLabels).filter((key) => {
    const value = filters[key as keyof ContactFilters]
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

export function ContactsFilters({
  filters,
  onChange,
  owners,
  organizations,
  endActions,
}: ContactsFiltersProps) {
  const [open, setOpen] = React.useState(false)
  const [draft, setDraft] = React.useState<ContactFilters>(filters)
  const activeFilterCount = countModalFilters(filters)

  React.useEffect(() => {
    if (open) {
      setDraft(filters)
    }
  }, [open, filters])

  function updateDraft<K extends keyof ContactFilters>(
    key: K,
    value: ContactFilters[K]
  ) {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  function applyFilters() {
    onChange({ ...filters, ...draft })
    setOpen(false)
  }

  function clearAll() {
    onChange(defaultContactFilters)
    setDraft(defaultContactFilters)
    setOpen(false)
  }

  function clearFilter(key: keyof ContactFilters) {
    const next = { ...filters, [key]: "all" as ContactFilters[typeof key] }
    onChange(next)
  }

  const activeChips = (
    Object.keys(filterLabels) as Array<keyof ContactFilters>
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
            placeholder="Search name, company, email..."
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
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 text-xs"
            onClick={clearAll}
          >
            <RotateCcwIcon />
            Clear all
          </Button>
        </div>
      ) : null}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Filter contacts</DialogTitle>
            <DialogDescription>
              Choose the criteria you want, then click Apply filters.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 sm:grid-cols-2">
            <FilterField
              id="modal-owner"
              label="Owner"
              value={draft.owner}
              onValueChange={(value) => updateDraft("owner", value ?? "all")}
              options={owners}
            />
            <FilterField
              id="modal-organization"
              label="Organization"
              value={draft.organization}
              onValueChange={(value) =>
                updateDraft("organization", value ?? "all")
              }
              options={organizations}
            />
            <FilterField
              id="modal-category"
              label="Category"
              value={draft.category}
              onValueChange={(value) => updateDraft("category", value ?? "all")}
              options={contactCategories}
            />
            <FilterField
              id="modal-follow-up"
              label="Follow-up Status"
              value={draft.followUpStatus}
              onValueChange={(value) =>
                updateDraft("followUpStatus", value ?? "all")
              }
              options={followUpStatuses}
            />
            <FilterField
              id="modal-buyer-role"
              label="Buyer Role"
              value={draft.buyerRole}
              onValueChange={(value) => updateDraft("buyerRole", value ?? "all")}
              options={buyerRoles}
            />
            <FilterField
              id="modal-commodity"
              label="Commodity"
              value={draft.commodity}
              onValueChange={(value) => updateDraft("commodity", value ?? "all")}
              options={commodities}
            />
            <FilterField
              id="modal-country"
              label="Country"
              value={draft.country}
              onValueChange={(value) => updateDraft("country", value ?? "all")}
              options={countries}
            />
            <FilterField
              id="modal-open-opp"
              label="Has Open Opportunity"
              value={draft.hasOpenOpportunity}
              onValueChange={(value) =>
                updateDraft("hasOpenOpportunity", value ?? "all")
              }
              options={["yes", "no"]}
              allLabel="Any"
            />
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={clearAll}>
              Clear all
            </Button>
            <Button onClick={applyFilters}>Apply filters</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
