"use client"

import Link from "next/link"
import { toast } from "sonner"

import { RelationshipBadge } from "@/components/organizations/relationship-badge"
import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Organization } from "@/lib/types/organization"
import {
  ArrowLeftIcon,
  CalendarIcon,
  EllipsisVerticalIcon,
  HandshakeIcon,
  MailIcon,
  PencilIcon,
  PlusIcon,
  StickyNoteIcon,
} from "lucide-react"

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

export function OrganizationDetailHeader({
  organization,
}: {
  organization: Organization
}) {
  return (
    <div className="space-y-4">
      <Button
        variant="ghost"
        size="sm"
        className="-ml-2 h-8 w-fit px-2"
        nativeButton={false}
        render={<Link href="/organizations" />}
      >
        <ArrowLeftIcon data-icon="inline-start" />
        Back to Organizations
      </Button>

      <div className="flex flex-col gap-4 rounded-xl border bg-card p-4 md:flex-row md:items-center md:justify-between md:p-5">
        <div className="flex min-w-0 items-center gap-4">
          <Avatar className="size-14 shrink-0 rounded-xl">
            <AvatarFallback className="rounded-xl text-base font-medium">
              {getInitials(organization.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 space-y-1">
            <h1 className="text-xl font-semibold tracking-tight md:text-2xl">
              {organization.name}
            </h1>
            <p className="text-sm text-muted-foreground">
              {organization.industry} · {organization.type} · {organization.country}
            </p>
            <RelationshipBadge
              health={organization.relationshipHealth}
              score={organization.relationshipScore}
            />
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button size="sm" onClick={() => toast.message("Edit organization")}>
            <PencilIcon data-icon="inline-start" />
            Edit
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.message("Add contact")}
          >
            <PlusIcon data-icon="inline-start" />
            Add Contact
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.message("Create opportunity")}
          >
            <HandshakeIcon data-icon="inline-start" />
            Opportunity
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.message("Schedule meeting")}
          >
            <CalendarIcon />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.message("Add note")}
          >
            <StickyNoteIcon />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button size="sm" variant="outline" className="px-2" />}
            >
              <EllipsisVerticalIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <MailIcon />
                Send Email
              </DropdownMenuItem>
              <DropdownMenuItem>Upload Document</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">
                Delete Organization
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  )
}
