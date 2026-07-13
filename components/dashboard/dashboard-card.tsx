import { cn } from "@/lib/utils"

export function dashboardCardClassName(className?: string) {
  return cn("rounded-xl border bg-card shadow-sm", className)
}
