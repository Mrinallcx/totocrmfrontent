"use client"

import Link from "next/link"
import { toast } from "sonner"

import { RelationshipBadge } from "@/components/organizations/relationship-badge"
import { StatusBadge } from "@/components/organizations/status-badge"
import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { buildOrganizationPreview } from "@/lib/data/organizations"
import type { Organization } from "@/lib/types/organization"
import {
  ExternalLinkIcon,
  HandshakeIcon,
  PlusIcon,
} from "lucide-react"

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

type OrganizationPreviewDrawerProps = {
  organization: Organization | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function OrganizationPreviewDrawer({
  organization,
  open,
  onOpenChange,
}: OrganizationPreviewDrawerProps) {
  if (!organization) return null

  const preview = buildOrganizationPreview(organization)

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader className="border-b pb-4">
          <div className="flex items-start gap-3 pr-8">
            <Avatar className="size-12 rounded-xl">
              <AvatarFallback className="rounded-xl text-sm font-medium">
                {getInitials(organization.name)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 space-y-1">
              <SheetTitle className="text-lg leading-snug">
                {organization.name}
              </SheetTitle>
              <SheetDescription className="leading-snug">
                {organization.industry} · {organization.type}
              </SheetDescription>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <StatusBadge status={organization.status} />
                <Badge variant="outline" className="font-normal">
                  {organization.country}
                </Badge>
              </div>
            </div>
          </div>
        </SheetHeader>

        <div className="space-y-5 px-4 py-4">
          {organization.website ? (
            <a
              href={organization.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
            >
              {organization.website.replace(/^https?:\/\//, "")}
              <ExternalLinkIcon className="size-3.5" />
            </a>
          ) : null}

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border p-3">
              <p className="text-xs text-muted-foreground">Owner</p>
              <p className="mt-1 text-sm font-medium">{organization.owner}</p>
            </div>
            <div className="rounded-lg border p-3">
              <p className="text-xs text-muted-foreground">Commodity</p>
              <p className="mt-1 text-sm font-medium">
                {organization.commodityFocus}
              </p>
            </div>
            <div className="rounded-lg border p-3">
              <p className="text-xs text-muted-foreground">Contacts</p>
              <p className="mt-1 text-sm font-medium tabular-nums">
                {organization.contacts}
              </p>
            </div>
            <div className="rounded-lg border p-3">
              <p className="text-xs text-muted-foreground">Opportunities</p>
              <p className="mt-1 text-sm font-medium tabular-nums">
                {organization.openOpportunities}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">
              Relationship Health
            </p>
            <RelationshipBadge
              health={organization.relationshipHealth}
              score={organization.relationshipScore}
            />
            <p className="text-xs text-muted-foreground">
              Last interaction: {organization.lastInteraction}
            </p>
          </div>

          <Separator />

          <div className="space-y-2">
            <p className="text-sm font-medium">Recent Activities</p>
            <ul className="space-y-2">
              {preview.recentActivities.map((activity) => (
                <li
                  key={activity.id}
                  className="rounded-lg border px-3 py-2 text-sm"
                >
                  <p className="leading-snug">{activity.summary}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {activity.date}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium">Quick Notes</p>
            <ul className="space-y-2">
              {preview.quickNotes.map((note, index) => (
                <li
                  key={index}
                  className="rounded-lg bg-muted/40 px-3 py-2 text-sm leading-relaxed text-muted-foreground"
                >
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <SheetFooter className="border-t bg-muted/20">
          <Button
            className="w-full"
            nativeButton={false}
            render={<Link href={`/organizations/${organization.id}`} />}
          >
            View Full Profile
          </Button>
          <div className="grid w-full grid-cols-2 gap-2">
            <Button
              variant="outline"
              onClick={() => toast.message("Add contact")}
            >
              <PlusIcon />
              Add Contact
            </Button>
            <Button
              variant="outline"
              onClick={() => toast.message("Create opportunity")}
            >
              <HandshakeIcon />
              Create Opportunity
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
