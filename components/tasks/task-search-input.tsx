"use client"

import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { SearchIcon, XIcon } from "lucide-react"

export function TaskSearchInput({
  value,
  onChange,
  className,
}: {
  value: string
  onChange: (value: string) => void
  className?: string
}) {
  return (
    <div className={cn("relative min-w-0", className)}>
      <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search tasks, contacts, organizations..."
        type="text"
        autoComplete="off"
        spellCheck={false}
        className={cn(
          "h-8 w-full appearance-none rounded-lg bg-muted/40 pl-8 text-sm shadow-none",
          value ? "pr-8" : "pr-2.5",
          "border-transparent focus-visible:border-input focus-visible:bg-background focus-visible:ring-2 focus-visible:ring-ring/20",
          "[&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        )}
      />
      {value ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange("")}
          className="absolute top-1/2 right-2 flex size-4 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <XIcon className="size-3" />
        </button>
      ) : null}
    </div>
  )
}
