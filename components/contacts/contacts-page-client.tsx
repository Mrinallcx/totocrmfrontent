"use client"

import * as React from "react"
import { toast } from "sonner"

import { AddContactDialog } from "@/components/contacts/add-contact-dialog"
import { ContactsHeader } from "@/components/contacts/contacts-header"
import { ContactsStats } from "@/components/contacts/contacts-stats"
import { ContactsTable } from "@/components/contacts/contacts-table"
import { ImportContactsDialog } from "@/components/contacts/import-contacts-dialog"
import { defaultContacts } from "@/lib/data/contacts"
import type { Contact } from "@/lib/types/contact"

const STORAGE_KEY = "toto-crm-contacts"

function loadContacts(): Contact[] {
  if (typeof window === "undefined") {
    return defaultContacts
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) {
      return defaultContacts
    }

    const parsed = JSON.parse(stored) as Contact[]
    return parsed.length ? parsed : defaultContacts
  } catch {
    return defaultContacts
  }
}

function saveContacts(contacts: Contact[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts))
}

export function ContactsPageClient() {
  const [contacts, setContacts] = React.useState<Contact[]>(defaultContacts)
  const [importOpen, setImportOpen] = React.useState(false)
  const [addOpen, setAddOpen] = React.useState(false)
  const [hydrated, setHydrated] = React.useState(false)

  React.useEffect(() => {
    setContacts(loadContacts())
    setHydrated(true)
  }, [])

  React.useEffect(() => {
    if (hydrated) {
      saveContacts(contacts)
    }
  }, [contacts, hydrated])

  function handleExport(selected?: Contact[]) {
    const data = selected ?? contacts
    const headers = [
      "Name",
      "Job Title",
      "Organization",
      "Category",
      "Buyer Role",
      "Owner",
      "Email",
      "Phone",
      "Relationship Score",
      "Last Interaction",
      "Next Touch",
      "Follow-up Status",
      "Open Opportunities",
      "Commodity",
      "Country",
      "Date Added",
      "Tags",
    ]

    const rows = data.map((contact) => [
      contact.name,
      contact.jobTitle,
      contact.organization,
      contact.category,
      contact.buyerRole,
      contact.owner,
      contact.email ?? "",
      contact.phone ?? "",
      contact.relationshipScore,
      contact.lastInteraction,
      contact.nextTouch,
      contact.followUpStatus,
      contact.openOpportunities,
      contact.commodity ?? "",
      contact.country ?? "",
      contact.dateAdded ?? "",
      contact.tags.join("; "),
    ])

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")
      )
      .join("\n")

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "toto-crm-contacts.csv"
    link.click()
    URL.revokeObjectURL(url)
    toast.success(
      selected
        ? `Exported ${data.length} selected contact${data.length === 1 ? "" : "s"}`
        : "Contacts exported to CSV"
    )
  }

  if (!hydrated) {
    return (
      <div className="flex min-w-0 max-w-full flex-1 flex-col gap-4 overflow-x-hidden p-4 md:gap-6 md:p-6">
        <div className="h-16 animate-pulse rounded-xl bg-muted/60" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-28 animate-pulse rounded-xl bg-muted/60"
            />
          ))}
        </div>
        <div className="h-96 animate-pulse rounded-xl bg-muted/60" />
      </div>
    )
  }

  return (
    <div className="flex min-w-0 max-w-full flex-1 flex-col gap-4 overflow-x-hidden p-4 md:gap-6 md:p-6">
      <ContactsHeader
        onAddClick={() => setAddOpen(true)}
        onImportClick={() => setImportOpen(true)}
        onExportClick={handleExport}
      />
      <ContactsStats contacts={contacts} />
      <ContactsTable
        contacts={contacts}
        onImportClick={() => setImportOpen(true)}
        onExportSelected={handleExport}
      />
      <AddContactDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        existingContacts={contacts}
        onAdd={setContacts}
      />
      <ImportContactsDialog
        open={importOpen}
        onOpenChange={setImportOpen}
        existingContacts={contacts}
        onImport={setContacts}
      />
    </div>
  )
}
