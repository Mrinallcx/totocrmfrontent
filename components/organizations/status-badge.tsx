import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { OrganizationStatus } from "@/lib/types/organization"

const statusStyles: Record<OrganizationStatus, string> = {
  Active: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Prospect: "border-sky-200 bg-sky-50 text-sky-700",
  Partner: "border-violet-200 bg-violet-50 text-violet-700",
  Client: "border-indigo-200 bg-indigo-50 text-indigo-700",
  Inactive: "border-border bg-muted text-muted-foreground",
}

export function StatusBadge({ status }: { status: OrganizationStatus }) {
  return (
    <Badge
      variant="outline"
      className={cn("rounded-full px-2.5 font-normal", statusStyles[status])}
    >
      {status}
    </Badge>
  )
}
