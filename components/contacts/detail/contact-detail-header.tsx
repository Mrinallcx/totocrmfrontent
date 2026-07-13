"use client"

import Link from "next/link"
import { toast } from "sonner"

import { FollowUpStatusBadge } from "@/components/contacts/follow-up-status-badge"
import { RelationshipScore } from "@/components/contacts/relationship-score"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Contact } from "@/lib/types/contact"
import type { ContactDetailData } from "@/lib/types/contact-detail"
import {
  ArrowLeftIcon,
  CalendarIcon,
  EllipsisVerticalIcon,
  MailIcon,
  PencilIcon,
  PlusIcon,
  StickyNoteIcon,
} from "lucide-react"

const statusStyles = {
  Active: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Prospect: "border-sky-200 bg-sky-50 text-sky-700",
  Client: "border-violet-200 bg-violet-50 text-violet-700",
  Inactive: "border-border bg-muted text-muted-foreground",
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

export function ContactDetailHeader({
  contact,
  detail,
}: {
  contact: Contact
  detail: ContactDetailData
}) {
  return (
    <div className="space-y-4">
      <Button
        variant="ghost"
        size="sm"
        className="-ml-2 h-8 w-fit px-2"
        nativeButton={false}
        render={<Link href="/contacts" />}
      >
        <ArrowLeftIcon data-icon="inline-start" />
        Back to Contacts
      </Button>

      <div className="flex flex-col gap-4 rounded-xl border bg-card p-4 md:flex-row md:items-center md:justify-between md:p-5">
        <div className="flex min-w-0 items-center gap-4">
          <Avatar className="size-14 shrink-0 rounded-xl">
            <AvatarImage src="" alt={contact.name} />
            <AvatarFallback className="rounded-xl text-base">
              {getInitials(contact.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold tracking-tight md:text-2xl">
                {contact.name}
              </h1>
              <Badge variant="outline" className={statusStyles[detail.status]}>
                {detail.status}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              {contact.jobTitle} · {contact.organization}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <RelationshipScore score={contact.relationshipScore} />
              <FollowUpStatusBadge status={contact.followUpStatus} />
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            size="sm"
            onClick={() => toast.message("Edit contact")}
          >
            <PencilIcon data-icon="inline-start" />
            Edit
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.message("Schedule meeting")}
          >
            <CalendarIcon data-icon="inline-start" />
            Schedule
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.message("Compose email")}
          >
            <MailIcon />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button size="sm" variant="outline" className="px-2" />}
            >
              <EllipsisVerticalIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => toast.message("Create opportunity")}
              >
                <PlusIcon />
                Create Opportunity
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => toast.message("Add note")}>
                <StickyNoteIcon />
                Add Note
              </DropdownMenuItem>
              <DropdownMenuItem>Upload Document</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">
                Delete Contact
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  )
}
