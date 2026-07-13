"use client"

import * as React from "react"
import { toast } from "sonner"

import { AddOpportunityDialog } from "@/components/opportunities/add-opportunity-dialog"
import { OpportunitiesHeader } from "@/components/opportunities/opportunities-header"
import { OpportunitiesStats } from "@/components/opportunities/opportunities-stats"
import { OpportunitiesTable } from "@/components/opportunities/opportunities-table"
import { defaultOpportunities } from "@/lib/data/opportunities"
import type { Opportunity } from "@/lib/types/opportunity"

const STORAGE_KEY = "toto-crm-opportunities"

function load(): Opportunity[] {
  if (typeof window === "undefined") return defaultOpportunities
  try {
    const s = window.localStorage.getItem(STORAGE_KEY)
    if (!s) return defaultOpportunities
    const p = JSON.parse(s) as Opportunity[]
    return p.length ? p : defaultOpportunities
  } catch {
    return defaultOpportunities
  }
}

export function OpportunitiesPageClient() {
  const [opportunities, setOpportunities] = React.useState(defaultOpportunities)
  const [addOpen, setAddOpen] = React.useState(false)
  const [hydrated, setHydrated] = React.useState(false)

  React.useEffect(() => {
    setOpportunities(load())
    setHydrated(true)
  }, [])

  React.useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(opportunities))
  }, [opportunities, hydrated])

  function handleExport(selected?: Opportunity[]) {
    const data = selected ?? opportunities
    const headers = ["Opportunity", "Organization", "Stage", "Deal Size", "Fee", "Probability", "Owner", "Close", "Status"]
    const rows = data.map((o) => [o.name, o.organization, o.stage, o.dealSize, o.expectedFee, o.probability, o.owner, o.expectedClose, o.status])
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "toto-crm-opportunities.csv"
    a.click()
    URL.revokeObjectURL(url)
    toast.success("Exported to CSV")
  }

  if (!hydrated) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
        <div className="h-16 animate-pulse rounded-xl bg-muted/60" />
        <div className="flex gap-4">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-28 w-[17.5rem] shrink-0 animate-pulse rounded-xl bg-muted/60" />)}</div>
        <div className="h-96 animate-pulse rounded-xl bg-muted/60" />
      </div>
    )
  }

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-4 overflow-x-hidden p-4 md:gap-6 md:p-6">
      <OpportunitiesHeader
        onAddClick={() => setAddOpen(true)}
        onImportClick={() => toast.message("Import opportunities")}
        onExportClick={() => handleExport()}
      />
      <OpportunitiesStats opportunities={opportunities} />
      <OpportunitiesTable opportunities={opportunities} onExportSelected={handleExport} />
      <AddOpportunityDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        existingOpportunities={opportunities}
        onAdd={setOpportunities}
      />
    </div>
  )
}
