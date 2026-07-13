"use client"

import * as React from "react"
import Link from "next/link"

import { OpportunityDetailHeader } from "@/components/opportunities/detail/opportunity-detail-header"
import { OpportunityDetailKpis } from "@/components/opportunities/detail/opportunity-detail-kpis"
import {
  OpportunityBottomSection,
  OpportunityDetailTabs,
} from "@/components/opportunities/detail/opportunity-detail-tabs"
import { OpportunityProfileSidebar } from "@/components/opportunities/detail/opportunity-profile-sidebar"
import { OpportunityRightSidebar } from "@/components/opportunities/detail/opportunity-right-sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  buildOpportunityDetail,
  getOpportunityById,
} from "@/lib/data/opportunity-detail"

export function OpportunityDetailPageClient({ id }: { id: string }) {
  const [hydrated, setHydrated] = React.useState(false)
  const opportunity = React.useMemo(() => {
    if (!hydrated) return undefined
    return getOpportunityById(id)
  }, [id, hydrated])

  React.useEffect(() => setHydrated(true), [])

  if (!hydrated) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
        <div className="h-24 animate-pulse rounded-xl bg-muted/60" />
        <div className="flex gap-4">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-16 w-[17.5rem] shrink-0 animate-pulse rounded-xl bg-muted/60" />)}</div>
        <div className="h-96 animate-pulse rounded-xl bg-muted/60" />
      </div>
    )
  }

  if (!opportunity) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>Opportunity not found</CardTitle>
            <CardDescription>This deal may have been removed or the link is invalid.</CardDescription>
          </CardHeader>
        </Card>
        <Button render={<Link href="/opportunities" />} variant="outline" className="w-fit" nativeButton={false}>
          Back to pipeline
        </Button>
      </div>
    )
  }

  const detail = buildOpportunityDetail(opportunity)

  return (
    <div className="flex min-w-0 max-w-full flex-1 flex-col gap-5 overflow-x-hidden p-4 md:p-6">
      <OpportunityDetailHeader opportunity={opportunity} />
      <OpportunityDetailKpis opportunity={opportunity} />

      <div className="grid min-w-0 items-start gap-5 xl:grid-cols-[260px_minmax(0,1fr)_240px]">
        <OpportunityProfileSidebar opportunity={opportunity} />
        <OpportunityDetailTabs opportunity={opportunity} detail={detail} />
        <OpportunityRightSidebar opportunity={opportunity} detail={detail} />
      </div>

      <OpportunityBottomSection opportunity={opportunity} detail={detail} />
    </div>
  )
}
