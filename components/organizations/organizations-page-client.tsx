"use client"

import * as React from "react"
import { toast } from "sonner"

import { OrganizationsHeader } from "@/components/organizations/organizations-header"
import { OrganizationsStats } from "@/components/organizations/organizations-stats"
import { OrganizationsTable } from "@/components/organizations/organizations-table"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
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
import { defaultOrganizations } from "@/lib/data/organizations"
import {
  commodityFocusOptions,
  getRelationshipHealth,
  organizationIndustries,
  organizationTypes,
  orgCountries,
  type Organization,
} from "@/lib/types/organization"

const STORAGE_KEY = "toto-crm-organizations"

function loadOrganizations(): Organization[] {
  if (typeof window === "undefined") return defaultOrganizations

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return defaultOrganizations
    const parsed = JSON.parse(stored) as Organization[]
    return parsed.length ? parsed : defaultOrganizations
  } catch {
    return defaultOrganizations
  }
}

function saveOrganizations(organizations: Organization[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(organizations))
}

type AddOrganizationDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAdd: (organizations: Organization[]) => void
  existing: Organization[]
}

function AddOrganizationDialog({
  open,
  onOpenChange,
  onAdd,
  existing,
}: AddOrganizationDialogProps) {
  const [name, setName] = React.useState("")
  const [type, setType] = React.useState<string>(organizationTypes[0])
  const [industry, setIndustry] = React.useState<string>(organizationIndustries[0])
  const [commodityFocus, setCommodityFocus] = React.useState<string>(
    commodityFocusOptions[0]
  )
  const [country, setCountry] = React.useState<string>(orgCountries[0])
  const [owner, setOwner] = React.useState("Steven")

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!name.trim()) {
      toast.error("Organization name is required")
      return
    }

    const score = 65
    const today = new Date().toISOString().split("T")[0]
    const maxId = existing.reduce((max, org) => {
      const numeric = Number(org.id.replace(/\D/g, ""))
      return Number.isNaN(numeric) ? max : Math.max(max, numeric)
    }, existing.length)

    const newOrg: Organization = {
      id: `org-${maxId + 1}`,
      name: name.trim(),
      type: type as Organization["type"],
      industry: industry as Organization["industry"],
      commodityFocus: commodityFocus as Organization["commodityFocus"],
      country,
      owner,
      contacts: 0,
      openOpportunities: 0,
      lastInteraction: "—",
      relationshipScore: score,
      relationshipHealth: getRelationshipHealth(score),
      status: "Prospect",
      tags: [],
      website: `https://www.${name.toLowerCase().replace(/\s+/g, "")}.com`,
      dateAdded: today,
      lastUpdated: today,
      requiresFollowUp: false,
    }

    onAdd([...existing, newOrg])
    onOpenChange(false)
    setName("")
    toast.success(`${newOrg.name} added`)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Organization</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="space-y-2">
            <Label htmlFor="org-name">Company Name</Label>
            <Input
              id="org-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. BlackRock"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Type</Label>
              <Select value={type} onValueChange={(v) => v && setType(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {organizationTypes.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Industry</Label>
              <Select value={industry} onValueChange={(v) => v && setIndustry(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {organizationIndustries.map((i) => (
                      <SelectItem key={i} value={i}>
                        {i}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Commodity Focus</Label>
              <Select
                value={commodityFocus}
                onValueChange={(v) => v && setCommodityFocus(v)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {commodityFocusOptions.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Country</Label>
              <Select value={country} onValueChange={(v) => v && setCountry(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {orgCountries.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="org-owner">Primary Owner</Label>
            <Input
              id="org-owner"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Add Organization</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function OrganizationsPageClient() {
  const [organizations, setOrganizations] =
    React.useState<Organization[]>(defaultOrganizations)
  const [addOpen, setAddOpen] = React.useState(false)
  const [hydrated, setHydrated] = React.useState(false)

  React.useEffect(() => {
    setOrganizations(loadOrganizations())
    setHydrated(true)
  }, [])

  React.useEffect(() => {
    if (hydrated) saveOrganizations(organizations)
  }, [organizations, hydrated])

  function handleExport(selected?: Organization[]) {
    const data = selected ?? organizations
    const headers = [
      "Organization",
      "Type",
      "Industry",
      "Commodity Focus",
      "Country",
      "Owner",
      "Contacts",
      "Open Opportunities",
      "Last Interaction",
      "Relationship Health",
      "Relationship Score",
      "Status",
      "Tags",
      "Website",
      "Date Added",
    ]

    const rows = data.map((org) => [
      org.name,
      org.type,
      org.industry,
      org.commodityFocus,
      org.country,
      org.owner,
      org.contacts,
      org.openOpportunities,
      org.lastInteraction,
      org.relationshipHealth,
      org.relationshipScore,
      org.status,
      org.tags.join("; "),
      org.website ?? "",
      org.dateAdded,
    ])

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")
      )
      .join("\n")

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "toto-crm-organizations.csv"
    link.click()
    URL.revokeObjectURL(url)
    toast.success(
      selected
        ? `Exported ${data.length} organization${data.length === 1 ? "" : "s"}`
        : "Organizations exported to CSV"
    )
  }

  if (!hydrated) {
    return (
      <div className="flex min-w-0 max-w-full flex-1 flex-col gap-4 overflow-x-hidden p-4 md:gap-6 md:p-6">
        <div className="h-16 animate-pulse rounded-xl bg-muted/60" />
        <div className="mt-3 flex gap-4 overflow-hidden md:mt-5">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-28 w-[17.5rem] shrink-0 animate-pulse rounded-xl bg-muted/60"
            />
          ))}
        </div>
        <div className="h-16 animate-pulse rounded-xl bg-muted/60" />
        <div className="h-96 animate-pulse rounded-xl bg-muted/60" />
      </div>
    )
  }

  return (
    <div className="flex min-w-0 max-w-full flex-1 flex-col gap-4 overflow-x-hidden p-4 md:gap-6 md:p-6">
      <OrganizationsHeader
        onAddClick={() => setAddOpen(true)}
        onImportClick={() => toast.message("Import organizations coming soon")}
        onExportClick={() => handleExport()}
      />
      <OrganizationsStats organizations={organizations} />
      <OrganizationsTable
        organizations={organizations}
        onImportClick={() => toast.message("Import organizations coming soon")}
        onExportSelected={handleExport}
      />
      <AddOrganizationDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        onAdd={setOrganizations}
        existing={organizations}
      />
    </div>
  )
}
