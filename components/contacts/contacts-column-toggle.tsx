"use client"

import * as React from "react"
import type { Table } from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { contactColumnLabels } from "@/lib/contacts-table-columns"
import type { Contact } from "@/lib/types/contact"
import { Columns3Icon } from "lucide-react"

export function ContactsColumnToggle({
  table,
}: {
  table: Table<Contact>
}) {
  const [open, setOpen] = React.useState(false)

  const toggleableColumns = table
    .getAllColumns()
    .filter((column) => column.getCanHide())

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={(event) => {
          event.preventDefault()
          event.stopPropagation()
          setOpen(true)
        }}
      >
        <Columns3Icon data-icon="inline-start" />
        Columns
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Choose table columns</DialogTitle>
            <DialogDescription>
              Tick the columns you want to see. Your choices are saved
              automatically.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-3 sm:grid-cols-2">
            {toggleableColumns.map((column) => {
              const id = `column-${column.id}`
              const label = contactColumnLabels[column.id] ?? column.id

              return (
                <div key={column.id} className="flex items-center gap-2">
                  <Checkbox
                    id={id}
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) =>
                      column.toggleVisibility(value === true)
                    }
                  />
                  <Label htmlFor={id} className="font-normal">
                    {label}
                  </Label>
                </div>
              )
            })}
          </div>

          <DialogFooter>
            <Button type="button" onClick={() => setOpen(false)}>
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
