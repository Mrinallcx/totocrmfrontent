"use client"

import * as React from "react"
import { toast } from "sonner"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { assignContactIds } from "@/lib/data/contacts"
import {
  contactsImportSchema,
  normalizeImportedContacts,
  type Contact,
} from "@/lib/types/contact"
import { FileJsonIcon, UploadIcon } from "lucide-react"

type ImportContactsDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  existingContacts: Contact[]
  onImport: (contacts: Contact[]) => void
}

const exampleJson = `[
  {
    "name": "Jane Doe",
    "jobTitle": "Managing Director",
    "organization": "BlackRock",
    "category": "Investor",
    "buyerRole": "Economic Buyer",
    "owner": "Steven",
    "email": "jane.doe@blackrock.com",
    "phone": "+1 212 555 0199",
    "relationshipScore": 88,
    "lastInteraction": "Yesterday",
    "nextTouch": "Tomorrow",
    "followUpStatus": "Awaiting Us",
    "openOpportunities": 2,
    "tags": ["Gold", "Institutional"],
    "commodity": "Gold",
    "country": "United States",
    "dateAdded": "2026-07-01"
  }
]`

export function ImportContactsDialog({
  open,
  onOpenChange,
  existingContacts,
  onImport,
}: ImportContactsDialogProps) {
  const [fileName, setFileName] = React.useState<string | null>(null)
  const [parsedCount, setParsedCount] = React.useState(0)
  const [error, setError] = React.useState<string | null>(null)
  const [pendingContacts, setPendingContacts] = React.useState<
    Omit<Contact, "id">[]
  >([])
  const inputRef = React.useRef<HTMLInputElement>(null)

  function resetState() {
    setFileName(null)
    setParsedCount(0)
    setError(null)
    setPendingContacts([])
    if (inputRef.current) {
      inputRef.current.value = ""
    }
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      resetState()
    }
    onOpenChange(nextOpen)
  }

  async function parseFile(file: File) {
    setError(null)
    setFileName(file.name)

    if (!file.name.endsWith(".json")) {
      setError("Please upload a .json file.")
      setParsedCount(0)
      setPendingContacts([])
      return
    }

    try {
      const text = await file.text()
      const json = JSON.parse(text)
      const validated = contactsImportSchema.parse(json)
      const normalized = normalizeImportedContacts(validated)

      if (!normalized.length) {
        setError("The JSON file does not contain any contacts.")
        setParsedCount(0)
        setPendingContacts([])
        return
      }

      setPendingContacts(normalized)
      setParsedCount(normalized.length)
    } catch (err) {
      setParsedCount(0)
      setPendingContacts([])

      if (err instanceof z.ZodError) {
        setError(
          "Invalid contact format. Check required fields and enum values."
        )
        return
      }

      if (err instanceof SyntaxError) {
        setError("Invalid JSON. Please check the file format.")
        return
      }

      setError("Unable to read the file. Please try again.")
    }
  }

  function handleImport() {
    if (!pendingContacts.length) {
      setError("Upload a valid JSON file before importing.")
      return
    }

    const withIds = assignContactIds(pendingContacts, existingContacts)
    const existingEmails = new Set(
      existingContacts
        .map((contact) => contact.email?.toLowerCase())
        .filter(Boolean)
    )

    const uniqueImports = withIds.filter((contact) => {
      if (!contact.email) return true
      return !existingEmails.has(contact.email.toLowerCase())
    })

    const skipped = withIds.length - uniqueImports.length

    onImport([...existingContacts, ...uniqueImports])
    toast.success(
      `Imported ${uniqueImports.length} contact${uniqueImports.length === 1 ? "" : "s"}${
        skipped ? ` (${skipped} duplicate${skipped === 1 ? "" : "s"} skipped)` : ""
      }`
    )
    handleOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Import contacts from JSON</DialogTitle>
          <DialogDescription>
            Upload a JSON file with one contact or an array of contacts. Fields
            must match the CRM contact schema.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="contacts-json-upload">JSON file</Label>
            <div
              className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border border-dashed bg-muted/30 px-6 py-8 transition-colors hover:bg-muted/50"
              onClick={() => inputRef.current?.click()}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault()
                  inputRef.current?.click()
                }
              }}
              role="button"
              tabIndex={0}
            >
              <div className="flex size-10 items-center justify-center rounded-full bg-background ring-1 ring-foreground/10">
                <UploadIcon className="size-4 text-muted-foreground" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium">
                  Click to upload or drag a JSON file
                </p>
                <p className="text-xs text-muted-foreground">
                  Supports .json files with one or many contacts
                </p>
              </div>
              {fileName ? (
                <div className="flex items-center gap-2 rounded-full bg-background px-3 py-1 text-xs ring-1 ring-foreground/10">
                  <FileJsonIcon className="size-3.5" />
                  {fileName}
                  {parsedCount > 0 ? ` · ${parsedCount} ready` : ""}
                </div>
              ) : null}
            </div>
            <input
              ref={inputRef}
              id="contacts-json-upload"
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0]
                if (file) {
                  void parseFile(file)
                }
              }}
            />
          </div>

          <div className="space-y-2">
            <Label>Expected format</Label>
            <pre className="max-h-40 overflow-auto rounded-lg bg-muted/50 p-3 text-xs text-muted-foreground ring-1 ring-foreground/10">
              {exampleJson}
            </pre>
          </div>

          {error ? (
            <p className="text-sm text-destructive">{error}</p>
          ) : null}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => handleOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleImport} disabled={!pendingContacts.length}>
            Import {parsedCount > 0 ? `${parsedCount} contacts` : "contacts"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
