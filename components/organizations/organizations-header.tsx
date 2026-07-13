"use client"

import { Button } from "@/components/ui/button"
import { DownloadIcon, PlusIcon, UploadIcon } from "lucide-react"

type OrganizationsHeaderProps = {
  onAddClick: () => void
  onImportClick: () => void
  onExportClick: () => void
}

export function OrganizationsHeader({
  onAddClick,
  onImportClick,
  onExportClick,
}: OrganizationsHeaderProps) {
  return (
    <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Organizations</h2>
        <p className="text-sm text-muted-foreground">
          Manage all companies, funds, banks, exchanges, partners, and
          institutions.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={onAddClick}>
          <PlusIcon data-icon="inline-start" />
          Add Organization
        </Button>
        <Button size="sm" variant="outline" onClick={onImportClick}>
          <UploadIcon data-icon="inline-start" />
          Import Organizations
        </Button>
        <Button size="sm" variant="outline" onClick={onExportClick}>
          <DownloadIcon data-icon="inline-start" />
          Export CSV
        </Button>
      </div>
    </div>
  )
}
