"use client"

import * as React from "react"
import Link from "next/link"

import { OrganizationDetailHeader } from "@/components/organizations/detail/organization-detail-header"
import { OrganizationDetailKpis } from "@/components/organizations/detail/organization-detail-kpis"
import {
  OrganizationAnalyticsSection,
  OrganizationDetailTabs,
} from "@/components/organizations/detail/organization-detail-tabs"
import { OrganizationProfileSidebar } from "@/components/organizations/detail/organization-profile-sidebar"
import { OrganizationRightSidebar } from "@/components/organizations/detail/organization-right-sidebar"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  buildOrganizationDetail,
  getOrganizationById,
} from "@/lib/data/organization-detail"

export function OrganizationDetailPageClient({ id }: { id: string }) {
  const [hydrated, setHydrated] = React.useState(false)
  const organization = React.useMemo(() => {
    if (!hydrated) return undefined
    return getOrganizationById(id)
  }, [id, hydrated])

  React.useEffect(() => {
    setHydrated(true)
  }, [])

  if (!hydrated) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 md:gap-5 md:p-6">
        <div className="h-24 animate-pulse rounded-xl bg-muted/60" />
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-16 w-[17.5rem] shrink-0 animate-pulse rounded-xl bg-muted/60"
            />
          ))}
        </div>
        <div className="h-96 animate-pulse rounded-xl bg-muted/60" />
      </div>
    )
  }

  if (!organization) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>Organization not found</CardTitle>
            <CardDescription>
              This organization may have been removed or the link is invalid.
            </CardDescription>
          </CardHeader>
        </Card>
        <Button
          render={<Link href="/organizations" />}
          variant="outline"
          className="w-fit"
          nativeButton={false}
        >
          Back to organizations
        </Button>
      </div>
    )
  }

  const detail = buildOrganizationDetail(organization)

  return (
    <div className="flex min-w-0 max-w-full flex-1 flex-col gap-5 overflow-x-hidden p-4 md:p-6">
      <OrganizationDetailHeader organization={organization} />
      <OrganizationDetailKpis organization={organization} detail={detail} />

      <div className="grid min-w-0 items-start gap-5 xl:grid-cols-[260px_minmax(0,1fr)_240px]">
        <OrganizationProfileSidebar
          organization={organization}
          detail={detail}
        />
        <OrganizationDetailTabs organization={organization} detail={detail} />
        <OrganizationRightSidebar organization={organization} detail={detail} />
      </div>

      <OrganizationAnalyticsSection
        organization={organization}
        detail={detail}
      />
    </div>
  )
}
