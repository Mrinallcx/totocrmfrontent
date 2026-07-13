import { Suspense } from "react"

import { SettingsPageClient } from "@/components/settings/settings-page-client"
import { Skeleton } from "@/components/ui/skeleton"

function SettingsFallback() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 md:px-6">
      <Skeleton className="h-8 w-40" />
      <Skeleton className="h-4 w-72" />
      <div className="flex gap-8">
        <Skeleton className="hidden h-80 w-52 md:block" />
        <div className="flex-1 space-y-4">
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-56 w-full" />
        </div>
      </div>
    </div>
  )
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<SettingsFallback />}>
      <SettingsPageClient />
    </Suspense>
  )
}
