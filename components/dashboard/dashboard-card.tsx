import { cn } from "@/lib/utils"

export function dashboardCardClassName(className?: string) {
  return cn(
    "rounded-xl shadow-sm ring-1 ring-foreground/8 transition-all duration-300",
    "hover:scale-[1.01] hover:shadow-md",
    "animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-500",
    className
  )
}
