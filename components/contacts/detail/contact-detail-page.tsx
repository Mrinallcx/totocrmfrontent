"use client"

import * as React from "react"
import Link from "next/link"

import { ContactDetailHeader } from "@/components/contacts/detail/contact-detail-header"
import { ContactDetailKpis } from "@/components/contacts/detail/contact-detail-kpis"
import {
  ContactDetailTabs,
  ContactRelatedSection,
} from "@/components/contacts/detail/contact-detail-tabs"
import { ContactProfileSidebar } from "@/components/contacts/detail/contact-profile-sidebar"
import { ContactRightSidebar } from "@/components/contacts/detail/contact-right-sidebar"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  buildContactDetail,
  getContactById,
} from "@/lib/data/contact-detail"

export function ContactDetailPageClient({ id }: { id: string }) {
  const [hydrated, setHydrated] = React.useState(false)
  const contact = React.useMemo(() => {
    if (!hydrated) return undefined
    return getContactById(id)
  }, [id, hydrated])

  React.useEffect(() => {
    setHydrated(true)
  }, [])

  if (!hydrated) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 md:gap-5 md:p-6">
        <div className="h-24 animate-pulse rounded-xl bg-muted/60" />
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-16 animate-pulse rounded-xl bg-muted/60" />
          ))}
        </div>
        <div className="h-96 animate-pulse rounded-xl bg-muted/60" />
      </div>
    )
  }

  if (!contact) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
        <Card className="rounded-xl border shadow-none">
          <CardHeader>
            <CardTitle>Contact not found</CardTitle>
            <CardDescription>
              This contact may have been removed or the link is invalid.
            </CardDescription>
          </CardHeader>
        </Card>
        <Button
          render={<Link href="/contacts" />}
          variant="outline"
          className="w-fit"
          nativeButton={false}
        >
          Back to contacts
        </Button>
      </div>
    )
  }

  const detail = buildContactDetail(contact)

  return (
    <div className="flex min-w-0 max-w-full flex-1 flex-col gap-5 overflow-x-hidden p-4 md:p-6">
      <ContactDetailHeader contact={contact} detail={detail} />
      <ContactDetailKpis contact={contact} detail={detail} />

      <div className="grid min-w-0 items-start gap-5 xl:grid-cols-[260px_minmax(0,1fr)_240px]">
        <ContactProfileSidebar contact={contact} detail={detail} />
        <ContactDetailTabs contact={contact} detail={detail} />
        <ContactRightSidebar contact={contact} detail={detail} />
      </div>

      <ContactRelatedSection contact={contact} detail={detail} />
    </div>
  )
}
