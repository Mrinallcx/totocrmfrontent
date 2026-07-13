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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { assignContactIds } from "@/lib/data/contacts"
import {
  buyerRoles,
  commodities,
  contactCategories,
  countries,
  followUpStatuses,
  type Contact,
} from "@/lib/types/contact"

const owners = ["Steven", "Monty", "Mrinal", "Alex", "Nina"]

const addContactFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  jobTitle: z.string().min(1, "Job title is required"),
  organization: z.string().min(1, "Organization is required"),
  email: z.string().optional(),
  phone: z.string().optional(),
  category: z.enum(contactCategories),
  buyerRole: z.enum(buyerRoles),
  owner: z.string().min(1, "Owner is required"),
  relationshipScore: z.coerce.number().min(0).max(100),
  followUpStatus: z.enum(followUpStatuses),
  lastInteraction: z.string().min(1),
  nextTouch: z.string().min(1),
  commodity: z.string().optional(),
  country: z.string().optional(),
  tags: z.string().optional(),
  openOpportunities: z.coerce.number().min(0),
})

type FormState = {
  name: string
  jobTitle: string
  organization: string
  email: string
  phone: string
  category: (typeof contactCategories)[number]
  buyerRole: (typeof buyerRoles)[number]
  owner: string
  relationshipScore: string
  followUpStatus: (typeof followUpStatuses)[number]
  lastInteraction: string
  nextTouch: string
  commodity: string
  country: string
  tags: string
  openOpportunities: string
}

const defaultFormState: FormState = {
  name: "",
  jobTitle: "",
  organization: "",
  email: "",
  phone: "",
  category: "Investor",
  buyerRole: "Economic Buyer",
  owner: "Steven",
  relationshipScore: "50",
  followUpStatus: "Awaiting Us",
  lastInteraction: "Today",
  nextTouch: "Tomorrow",
  commodity: "",
  country: "",
  tags: "",
  openOpportunities: "0",
}

type AddContactDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  existingContacts: Contact[]
  onAdd: (contacts: Contact[]) => void
}

function FormField({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label}
        {required ? <span className="text-destructive"> *</span> : null}
      </Label>
      {children}
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  )
}

export function AddContactDialog({
  open,
  onOpenChange,
  existingContacts,
  onAdd,
}: AddContactDialogProps) {
  const [form, setForm] = React.useState<FormState>(defaultFormState)
  const [errors, setErrors] = React.useState<Record<string, string>>({})

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  function resetForm() {
    setForm(defaultFormState)
    setErrors({})
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      resetForm()
    }
    onOpenChange(nextOpen)
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()

    if (form.email && !z.string().email().safeParse(form.email).success) {
      setErrors({ email: "Enter a valid email address" })
      return
    }

    const parsed = addContactFormSchema.safeParse(form)
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {}
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0])
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message
        }
      }
      setErrors(fieldErrors)
      return
    }

    const data = parsed.data
    const tags = data.tags
      ? data.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean)
      : []

    const newContact = assignContactIds(
      [
        {
          name: data.name,
          jobTitle: data.jobTitle,
          organization: data.organization,
          category: data.category,
          buyerRole: data.buyerRole,
          owner: data.owner,
          email: data.email || undefined,
          phone: data.phone || undefined,
          relationshipScore: data.relationshipScore,
          lastInteraction: data.lastInteraction,
          nextTouch: data.nextTouch,
          followUpStatus: data.followUpStatus,
          openOpportunities: data.openOpportunities,
          tags,
          commodity:
            data.commodity && commodities.includes(data.commodity as never)
              ? (data.commodity as (typeof commodities)[number])
              : undefined,
          country:
            data.country && countries.includes(data.country as never)
              ? (data.country as (typeof countries)[number])
              : undefined,
          dateAdded: new Date().toISOString().split("T")[0],
        },
      ],
      existingContacts
    )[0]

    onAdd([newContact, ...existingContacts])
    toast.success(`${newContact.name} added to contacts`)
    handleOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="flex max-h-[90vh] flex-col gap-0 overflow-hidden sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add contact</DialogTitle>
          <DialogDescription>
            Fill in the contact details below. Required fields are marked with *
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col overflow-hidden"
        >
          <div className="grid max-h-[60vh] gap-4 overflow-y-auto py-4 sm:grid-cols-2">
            <FormField id="name" label="Name" required error={errors.name}>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="John Smith"
              />
            </FormField>

            <FormField
              id="jobTitle"
              label="Job Title"
              required
              error={errors.jobTitle}
            >
              <Input
                id="jobTitle"
                value={form.jobTitle}
                onChange={(e) => update("jobTitle", e.target.value)}
                placeholder="Managing Director"
              />
            </FormField>

            <FormField
              id="organization"
              label="Organization"
              required
              error={errors.organization}
            >
              <Input
                id="organization"
                value={form.organization}
                onChange={(e) => update("organization", e.target.value)}
                placeholder="BlackRock"
              />
            </FormField>

            <FormField id="owner" label="Owner" required error={errors.owner}>
              <Select
                value={form.owner}
                onValueChange={(value) => update("owner", value ?? "Steven")}
              >
                <SelectTrigger id="owner">
                  <SelectValue placeholder="Select owner" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {owners.map((owner) => (
                      <SelectItem key={owner} value={owner}>
                        {owner}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormField>

            <FormField id="email" label="Email" error={errors.email}>
              <Input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="john.smith@blackrock.com"
              />
            </FormField>

            <FormField id="phone" label="Phone" error={errors.phone}>
              <Input
                id="phone"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="+1 212 555 0100"
              />
            </FormField>

            <FormField
              id="category"
              label="Category"
              required
              error={errors.category}
            >
              <Select
                value={form.category}
                onValueChange={(value) =>
                  update("category", (value ?? "Investor") as FormState["category"])
                }
              >
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {contactCategories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormField>

            <FormField
              id="buyerRole"
              label="Buyer Role"
              required
              error={errors.buyerRole}
            >
              <Select
                value={form.buyerRole}
                onValueChange={(value) =>
                  update(
                    "buyerRole",
                    (value ?? "Economic Buyer") as FormState["buyerRole"]
                  )
                }
              >
                <SelectTrigger id="buyerRole">
                  <SelectValue placeholder="Select buyer role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {buyerRoles.map((role) => (
                      <SelectItem key={role} value={role}>
                        {role}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormField>

            <FormField
              id="followUpStatus"
              label="Follow-up Status"
              required
              error={errors.followUpStatus}
            >
              <Select
                value={form.followUpStatus}
                onValueChange={(value) =>
                  update(
                    "followUpStatus",
                    (value ?? "Awaiting Us") as FormState["followUpStatus"]
                  )
                }
              >
                <SelectTrigger id="followUpStatus">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {followUpStatuses.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormField>

            <FormField
              id="relationshipScore"
              label="Relationship Score"
              required
              error={errors.relationshipScore}
            >
              <Input
                id="relationshipScore"
                type="number"
                min={0}
                max={100}
                value={form.relationshipScore}
                onChange={(e) => update("relationshipScore", e.target.value)}
              />
            </FormField>

            <FormField
              id="lastInteraction"
              label="Last Interaction"
              required
              error={errors.lastInteraction}
            >
              <Input
                id="lastInteraction"
                value={form.lastInteraction}
                onChange={(e) => update("lastInteraction", e.target.value)}
                placeholder="Today"
              />
            </FormField>

            <FormField
              id="nextTouch"
              label="Next Touch"
              required
              error={errors.nextTouch}
            >
              <Input
                id="nextTouch"
                value={form.nextTouch}
                onChange={(e) => update("nextTouch", e.target.value)}
                placeholder="Tomorrow"
              />
            </FormField>

            <FormField id="commodity" label="Commodity" error={errors.commodity}>
              <Select
                value={form.commodity || "none"}
                onValueChange={(value) =>
                  update("commodity", value === "none" ? "" : (value ?? ""))
                }
              >
                <SelectTrigger id="commodity">
                  <SelectValue placeholder="Select commodity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="none">None</SelectItem>
                    {commodities.map((commodity) => (
                      <SelectItem key={commodity} value={commodity}>
                        {commodity}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormField>

            <FormField id="country" label="Country" error={errors.country}>
              <Select
                value={form.country || "none"}
                onValueChange={(value) =>
                  update("country", value === "none" ? "" : (value ?? ""))
                }
              >
                <SelectTrigger id="country">
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="none">None</SelectItem>
                    {countries.map((country) => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormField>

            <FormField
              id="openOpportunities"
              label="Open Opportunities"
              error={errors.openOpportunities}
            >
              <Input
                id="openOpportunities"
                type="number"
                min={0}
                value={form.openOpportunities}
                onChange={(e) => update("openOpportunities", e.target.value)}
              />
            </FormField>

            <FormField id="tags" label="Tags" error={errors.tags}>
              <Input
                id="tags"
                value={form.tags}
                onChange={(e) => update("tags", e.target.value)}
                placeholder="Gold, Institutional"
              />
            </FormField>
          </div>

          <DialogFooter className="border-t pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Add contact</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
