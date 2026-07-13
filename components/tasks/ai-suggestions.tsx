"use client"

import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { SparklesIcon } from "lucide-react"

const suggestions = [
  "4 overdue follow-ups need attention",
  "BlackRock hasn't replied in 12 days",
  "UBS proposal should be sent today",
]

export function AISuggestions() {
  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-muted/30 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-start gap-2.5">
        <SparklesIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">
          {suggestions.join(" · ")}
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={() => toast.message("Drafting email...")}>
          Draft Email
        </Button>
        <Button size="sm" variant="outline" onClick={() => toast.message("Schedule meeting")}>
          Schedule
        </Button>
      </div>
    </div>
  )
}
