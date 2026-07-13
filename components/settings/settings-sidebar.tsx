"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"

import { cn } from "@/lib/utils"
import { isSettingsSectionId, settingsNavItems } from "@/lib/settings-nav"
import type { SettingsSectionId } from "@/lib/types/settings"

export function SettingsSidebar({
  activeSection,
  onSectionChange,
}: {
  activeSection: SettingsSectionId
  onSectionChange: (section: SettingsSectionId) => void
}) {
  const searchParams = useSearchParams()

  return (
    <nav className="flex flex-col gap-0.5">
      {settingsNavItems.map((item) => {
        const Icon = item.icon
        const isActive = activeSection === item.id
        const href = `/settings?section=${item.id}`

        return (
          <Link
            key={item.id}
            href={href}
            scroll={false}
            onClick={(e) => {
              e.preventDefault()
              onSectionChange(item.id)
              const params = new URLSearchParams(searchParams.toString())
              params.set("section", item.id)
              window.history.replaceState(null, "", `/settings?${params.toString()}`)
            }}
            className={cn(
              "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
              isActive
                ? "bg-muted font-medium text-foreground"
                : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
            )}
          >
            <Icon className="size-4 shrink-0" />
            <span>{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}

export function SettingsMobileNav({
  activeSection,
  onSectionChange,
}: {
  activeSection: SettingsSectionId
  onSectionChange: (section: SettingsSectionId) => void
}) {
  return (
    <select
      value={activeSection}
      onChange={(e) => {
        const value = e.target.value
        if (isSettingsSectionId(value)) {
          onSectionChange(value)
          window.history.replaceState(
            null,
            "",
            `/settings?section=${value}`
          )
        }
      }}
      className="h-9 w-full rounded-lg border bg-background px-3 text-sm md:hidden"
      aria-label="Settings section"
    >
      {settingsNavItems.map((item) => (
        <option key={item.id} value={item.id}>
          {item.label}
        </option>
      ))}
    </select>
  )
}
