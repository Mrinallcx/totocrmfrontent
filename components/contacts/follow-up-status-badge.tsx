import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { FollowUpStatus } from "@/lib/types/contact"

const statusStyles: Record<FollowUpStatus, string> = {
  "Awaiting Us": "border-amber-200 bg-amber-50 text-amber-700",
  "Awaiting Them": "border-sky-200 bg-sky-50 text-sky-700",
  Scheduled: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Overdue: "border-rose-200 bg-rose-50 text-rose-700",
  Nurture: "border-violet-200 bg-violet-50 text-violet-700",
  Inactive: "border-border bg-muted text-muted-foreground",
}

export function FollowUpStatusBadge({ status }: { status: FollowUpStatus }) {
  return (
    <Badge
      variant="outline"
      className={cn("rounded-full px-2.5 font-normal", statusStyles[status])}
    >
      {status}
    </Badge>
  )
}
