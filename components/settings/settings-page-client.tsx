"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import { toast } from "sonner"

import {
  SettingsMobileNav,
  SettingsSidebar,
} from "@/components/settings/settings-sidebar"
import { SettingsSectionContent } from "@/components/settings/settings-sections"
import { Button } from "@/components/ui/button"
import { defaultSettings } from "@/lib/data/settings"
import { isSettingsSectionId } from "@/lib/settings-nav"
import type { SettingsSectionId, SettingsState } from "@/lib/types/settings"

const STORAGE_KEY = "toto-crm-settings"

function loadSettings(): SettingsState {
  if (typeof window === "undefined") return defaultSettings
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return defaultSettings
    return { ...defaultSettings, ...JSON.parse(stored) } as SettingsState
  } catch {
    return defaultSettings
  }
}

export function SettingsPageClient() {
  const searchParams = useSearchParams()
  const sectionParam = searchParams.get("section") ?? "profile"
  const initialSection: SettingsSectionId = isSettingsSectionId(sectionParam)
    ? sectionParam
    : "profile"

  const [activeSection, setActiveSection] =
    React.useState<SettingsSectionId>(initialSection)
  const [settings, setSettings] = React.useState<SettingsState>(defaultSettings)
  const [savedSnapshot, setSavedSnapshot] =
    React.useState<SettingsState>(defaultSettings)
  const [hydrated, setHydrated] = React.useState(false)

  React.useEffect(() => {
    const loaded = loadSettings()
    setSettings(loaded)
    setSavedSnapshot(loaded)
    setHydrated(true)
  }, [])

  React.useEffect(() => {
    if (isSettingsSectionId(sectionParam)) {
      setActiveSection(sectionParam)
    }
  }, [sectionParam])

  const isDirty =
    hydrated && JSON.stringify(settings) !== JSON.stringify(savedSnapshot)

  function handleSave() {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    setSavedSnapshot(settings)
    toast.success("Settings saved")
  }

  function handleCancel() {
    setSettings(savedSnapshot)
    toast.message("Changes discarded")
  }

  function handleReset() {
    setSettings(defaultSettings)
    toast.message("Reset to defaults — save to apply")
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6 md:px-6 md:py-8">
        <header className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">Settings</h1>
          <p className="text-sm text-muted-foreground">
            Manage your account, workspace, and CRM preferences.
          </p>
        </header>

        <SettingsMobileNav
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />

        <div className="flex min-h-0 flex-1 gap-8">
          <aside className="hidden w-52 shrink-0 md:block">
            <SettingsSidebar
              activeSection={activeSection}
              onSectionChange={setActiveSection}
            />
          </aside>

          <div className="min-w-0 flex-1 pb-24">
            <SettingsSectionContent
              section={activeSection}
              settings={settings}
              updateSettings={setSettings}
            />
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6">
          <p className="text-xs text-muted-foreground">
            {isDirty ? "Unsaved changes" : "All changes saved"}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" variant="ghost" onClick={handleReset}>
              Reset to default
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleCancel}
              disabled={!isDirty}
            >
              Cancel
            </Button>
            <Button size="sm" onClick={handleSave} disabled={!isDirty}>
              Save changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
