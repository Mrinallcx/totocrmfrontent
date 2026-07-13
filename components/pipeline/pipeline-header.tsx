"use client"

import { Button } from "@/components/ui/button"
import { DownloadIcon, PlusIcon, UploadIcon } from "lucide-react"

export function PipelineHeader({
  onAddClick,
  onImportClick,
  onExportClick,
}: {
  onAddClick: () => void
  onImportClick: () => void
  onExportClick: () => void
}) {
  return (
    <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Pipeline</h2>
        <p className="text-sm text-muted-foreground">
          Track every opportunity from first contact to closed deal.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={onAddClick}>
          <PlusIcon data-icon="inline-start" />
          New Opportunity
        </Button>
        <Button size="sm" variant="outline" onClick={onImportClick}>
          <UploadIcon data-icon="inline-start" />
          Import
        </Button>
        <Button size="sm" variant="outline" onClick={onExportClick}>
          <DownloadIcon data-icon="inline-start" />
          Export
        </Button>
      </div>
    </div>
  )
}
