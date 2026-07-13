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
import { assignOpportunityIds } from "@/lib/data/opportunities"
import { loadAllOrganizations } from "@/lib/data/organization-detail"
import type { Organization } from "@/lib/types/organization"
import {
  dealTypes,
  opportunityCommodities,
  opportunityPriorities,
  opportunitySources,
  opportunityStages,
  type DealType,
  type Opportunity,
  type OpportunityPriority,
  type OpportunityStage,
} from "@/lib/types/opportunity"

const owners = ["Steven", "Monty", "Mrinal", "Alex", "Nina"]

const addOpportunityFormSchema = z.object({
  name: z.string().min(1, "Opportunity name is required"),
  organizationId: z.string().min(1, "Organization is required"),
  commodity: z.enum(opportunityCommodities),
  owner: z.string().min(1, "Owner is required"),
  dealSize: z.string().min(1, "Deal size is required"),
  expectedFee: z.string().min(1, "Expected fee is required"),
  probability: z.coerce.number().min(0).max(100),
  stage: z.enum(opportunityStages),
  priority: z.enum(opportunityPriorities),
  expectedClose: z.string().min(1, "Expected close date is required"),
  dealType: z.enum(dealTypes),
  source: z.enum(opportunitySources),
  status: z.enum(["Open", "Won", "Lost"]),
  tags: z.string().optional(),
})

type FormState = {
  name: string
  organizationId: string
  commodity: (typeof opportunityCommodities)[number]
  owner: string
  dealSize: string
  expectedFee: string
  probability: string
  stage: OpportunityStage
  priority: OpportunityPriority
  expectedClose: string
  dealType: DealType
  source: (typeof opportunitySources)[number]
  status: Opportunity["status"]
  tags: string
}

const defaultFormState: FormState = {
  name: "",
  organizationId: "",
  commodity: "Gold",
  owner: "Steven",
  dealSize: "",
  expectedFee: "",
  probability: "50",
  stage: "Lead",
  priority: "Medium",
  expectedClose: "",
  dealType: "SAFE",
  source: "Referral",
  status: "Open",
  tags: "",
}

type AddOpportunityDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  existingOpportunities: Opportunity[]
  onAdd: (opportunities: Opportunity[]) => void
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

function formatExpectedClose(isoDate: string) {
  const date = new Date(`${isoDate}T12:00:00`)
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

function statusForStage(stage: OpportunityStage): Opportunity["status"] {
  if (stage === "Lost") return "Lost"
  if (stage === "Mandate Signed") return "Won"
  return "Open"
}

export function AddOpportunityDialog({
  open,
  onOpenChange,
  existingOpportunities,
  onAdd,
}: AddOpportunityDialogProps) {
  const [form, setForm] = React.useState<FormState>(defaultFormState)
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [organizations, setOrganizations] = React.useState<Organization[]>([])

  React.useEffect(() => {
    if (open) {
      setOrganizations(loadAllOrganizations())
    }
  }, [open])

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  function updateStage(stage: OpportunityStage) {
    setForm((current) => ({
      ...current,
      stage,
      status: statusForStage(stage),
    }))
    setErrors((current) => {
      const next = { ...current }
      delete next.stage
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

    const parsed = addOpportunityFormSchema.safeParse(form)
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
    const organization = organizations.find((org) => org.id === data.organizationId)
    if (!organization) {
      setErrors({ organizationId: "Select a valid organization" })
      return
    }

    const tags = data.tags
      ? data.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean)
      : []

    const today = new Date().toISOString().split("T")[0]

    const newOpportunity = assignOpportunityIds(
      [
        {
          name: data.name.trim(),
          organizationId: organization.id,
          organization: organization.name,
          commodity: data.commodity,
          dealSize: data.dealSize.trim(),
          expectedFee: data.expectedFee.trim(),
          probability: data.probability,
          stage: data.stage,
          priority: data.priority,
          owner: data.owner,
          expectedClose: formatExpectedClose(data.expectedClose),
          lastActivity: "Today",
          openTasks: 0,
          dealType: data.dealType,
          source: data.source,
          status: data.status,
          tags,
          dateAdded: today,
          lastUpdated: today,
          country: "UK",
          meetingsCount: 0,
          emailsCount: 0,
          documentsCount: 0,
          commentsCount: 0,
          dealHealth: "Healthy",
          nextTask: "Define next action",
          upcomingMeeting: "No meeting scheduled",
          latestNote: "",
        },
      ],
      existingOpportunities
    )[0]

    onAdd([newOpportunity, ...existingOpportunities])
    toast.success(`${newOpportunity.name} added to pipeline`)
    handleOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="flex max-h-[90vh] flex-col gap-0 overflow-hidden sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add opportunity</DialogTitle>
          <DialogDescription>
            Create a new deal in the pipeline. Required fields are marked with *
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col overflow-hidden"
        >
          <div className="grid max-h-[60vh] gap-4 overflow-y-auto py-4 sm:grid-cols-2">
            <FormField id="name" label="Opportunity Name" required error={errors.name}>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Gold Tokenization Round"
              />
            </FormField>

            <FormField
              id="organizationId"
              label="Organization"
              required
              error={errors.organizationId}
            >
              <Select
                value={form.organizationId || "none"}
                onValueChange={(value) =>
                  update("organizationId", value === "none" ? "" : (value ?? ""))
                }
              >
                <SelectTrigger id="organizationId">
                  <SelectValue placeholder="Select organization" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="none" disabled>
                      Select organization
                    </SelectItem>
                    {organizations.map((org) => (
                      <SelectItem key={org.id} value={org.id}>
                        {org.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormField>

            <FormField id="commodity" label="Commodity" required error={errors.commodity}>
              <Select
                value={form.commodity}
                onValueChange={(value) =>
                  update("commodity", (value ?? "Gold") as FormState["commodity"])
                }
              >
                <SelectTrigger id="commodity">
                  <SelectValue placeholder="Select commodity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {opportunityCommodities.map((commodity) => (
                      <SelectItem key={commodity} value={commodity}>
                        {commodity}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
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

            <FormField id="dealSize" label="Deal Size" required error={errors.dealSize}>
              <Input
                id="dealSize"
                value={form.dealSize}
                onChange={(e) => update("dealSize", e.target.value)}
                placeholder="$50M"
              />
            </FormField>

            <FormField
              id="expectedFee"
              label="Expected Fee"
              required
              error={errors.expectedFee}
            >
              <Input
                id="expectedFee"
                value={form.expectedFee}
                onChange={(e) => update("expectedFee", e.target.value)}
                placeholder="$120K"
              />
            </FormField>

            <FormField
              id="probability"
              label="Probability (%)"
              required
              error={errors.probability}
            >
              <Input
                id="probability"
                type="number"
                min={0}
                max={100}
                value={form.probability}
                onChange={(e) => update("probability", e.target.value)}
              />
            </FormField>

            <FormField
              id="expectedClose"
              label="Expected Close"
              required
              error={errors.expectedClose}
            >
              <Input
                id="expectedClose"
                type="date"
                value={form.expectedClose}
                onChange={(e) => update("expectedClose", e.target.value)}
              />
            </FormField>

            <FormField id="stage" label="Stage" required error={errors.stage}>
              <Select value={form.stage} onValueChange={(value) => value && updateStage(value)}>
                <SelectTrigger id="stage">
                  <SelectValue placeholder="Select stage" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {opportunityStages.map((stage) => (
                      <SelectItem key={stage} value={stage}>
                        {stage}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormField>

            <FormField id="priority" label="Priority" required error={errors.priority}>
              <Select
                value={form.priority}
                onValueChange={(value) =>
                  update("priority", (value ?? "Medium") as FormState["priority"])
                }
              >
                <SelectTrigger id="priority">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {opportunityPriorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priority}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormField>

            <FormField id="dealType" label="Deal Type" required error={errors.dealType}>
              <Select
                value={form.dealType}
                onValueChange={(value) =>
                  update("dealType", (value ?? "SAFE") as FormState["dealType"])
                }
              >
                <SelectTrigger id="dealType">
                  <SelectValue placeholder="Select deal type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {dealTypes.map((dealType) => (
                      <SelectItem key={dealType} value={dealType}>
                        {dealType}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormField>

            <FormField id="source" label="Source" required error={errors.source}>
              <Select
                value={form.source}
                onValueChange={(value) =>
                  update("source", (value ?? "Referral") as FormState["source"])
                }
              >
                <SelectTrigger id="source">
                  <SelectValue placeholder="Select source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {opportunitySources.map((source) => (
                      <SelectItem key={source} value={source}>
                        {source}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormField>

            <FormField id="status" label="Status" required error={errors.status}>
              <Select
                value={form.status}
                onValueChange={(value) =>
                  update("status", (value ?? "Open") as FormState["status"])
                }
              >
                <SelectTrigger id="status">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="Open">Open</SelectItem>
                    <SelectItem value="Won">Won</SelectItem>
                    <SelectItem value="Lost">Lost</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormField>

            <FormField id="tags" label="Tags" error={errors.tags}>
              <Input
                id="tags"
                value={form.tags}
                onChange={(e) => update("tags", e.target.value)}
                placeholder="Gold, Institutional, High Value"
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
            <Button type="submit">Add opportunity</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
