import { z } from "zod"

export const contactCategories = [
  "Investor",
  "Prospect",
  "Partner",
  "Client",
  "Service Provider",
  "Counsel",
  "Media",
  "Peer",
] as const

export const buyerRoles = [
  "Economic Buyer",
  "Decision Maker",
  "Champion",
  "Influencer",
  "Technical Buyer",
  "End User",
] as const

export const followUpStatuses = [
  "Awaiting Us",
  "Awaiting Them",
  "Scheduled",
  "Overdue",
  "Nurture",
  "Inactive",
] as const

export const commodities = [
  "Gold",
  "Silver",
  "Copper",
  "Oil & Gas",
  "LNG",
  "Iron Ore",
  "Coal",
  "Agriculture",
  "Real Estate",
  "Multi-Asset",
] as const

export const countries = [
  "United States",
  "United Kingdom",
  "Singapore",
  "Hong Kong",
  "Switzerland",
  "Australia",
  "Canada",
  "UAE",
  "Japan",
  "Germany",
] as const

export type ContactCategory = (typeof contactCategories)[number]
export type BuyerRole = (typeof buyerRoles)[number]
export type FollowUpStatus = (typeof followUpStatuses)[number]
export type Commodity = (typeof commodities)[number]
export type Country = (typeof countries)[number]

export const contactSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Name is required"),
  jobTitle: z.string().min(1, "Job title is required"),
  organization: z.string().min(1, "Organization is required"),
  category: z.enum(contactCategories),
  buyerRole: z.enum(buyerRoles),
  owner: z.string().min(1, "Owner is required"),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  relationshipScore: z.number().min(0).max(100),
  lastInteraction: z.string().min(1),
  nextTouch: z.string().min(1),
  followUpStatus: z.enum(followUpStatuses),
  openOpportunities: z.number().min(0).default(0),
  tags: z.array(z.string()).default([]),
  commodity: z.enum(commodities).optional(),
  country: z.enum(countries).optional(),
  dateAdded: z.string().optional(),
})

export type Contact = z.infer<typeof contactSchema> & { id: string }

export type ContactFilters = {
  search: string
  owner: string
  organization: string
  category: string
  buyerRole: string
  followUpStatus: string
  commodity: string
  country: string
  tags: string
  relationshipScore: string
  lastInteraction: string
  nextTouch: string
  dateAdded: string
  hasOpenOpportunity: string
  hasEmail: string
}

export const defaultContactFilters: ContactFilters = {
  search: "",
  owner: "all",
  organization: "all",
  category: "all",
  buyerRole: "all",
  followUpStatus: "all",
  commodity: "all",
  country: "all",
  tags: "all",
  relationshipScore: "all",
  lastInteraction: "all",
  nextTouch: "all",
  dateAdded: "all",
  hasOpenOpportunity: "all",
  hasEmail: "all",
}

export const contactsImportSchema = z.union([
  z.array(contactSchema),
  z.object({ contacts: z.array(contactSchema) }),
  contactSchema,
])

export function normalizeImportedContacts(
  data: z.infer<typeof contactsImportSchema>
): Omit<Contact, "id">[] {
  if (Array.isArray(data)) {
    return data
  }

  if ("contacts" in data) {
    return data.contacts
  }

  return [data]
}

export function filterContacts(
  contacts: Contact[],
  filters: ContactFilters
): Contact[] {
  return contacts.filter((contact) => {
    if (filters.search) {
      const query = filters.search.toLowerCase()
      const haystack = [
        contact.name,
        contact.organization,
        contact.email ?? "",
      ]
        .join(" ")
        .toLowerCase()

      if (!haystack.includes(query)) return false
    }

    if (filters.owner !== "all" && contact.owner !== filters.owner) return false
    if (
      filters.organization !== "all" &&
      contact.organization !== filters.organization
    ) {
      return false
    }
    if (filters.category !== "all" && contact.category !== filters.category) {
      return false
    }
    if (filters.buyerRole !== "all" && contact.buyerRole !== filters.buyerRole) {
      return false
    }
    if (
      filters.followUpStatus !== "all" &&
      contact.followUpStatus !== filters.followUpStatus
    ) {
      return false
    }
    if (
      filters.commodity !== "all" &&
      contact.commodity !== filters.commodity
    ) {
      return false
    }
    if (filters.country !== "all" && contact.country !== filters.country) {
      return false
    }
    if (
      filters.tags !== "all" &&
      !contact.tags.some((tag) => tag === filters.tags)
    ) {
      return false
    }
    if (filters.lastInteraction !== "all") {
      if (contact.lastInteraction !== filters.lastInteraction) return false
    }
    if (filters.nextTouch !== "all") {
      if (contact.nextTouch !== filters.nextTouch) return false
    }

    if (filters.relationshipScore !== "all") {
      const score = contact.relationshipScore
      if (filters.relationshipScore === "90-100" && score < 90) return false
      if (filters.relationshipScore === "70-89" && (score < 70 || score > 89)) {
        return false
      }
      if (filters.relationshipScore === "50-69" && (score < 50 || score > 69)) {
        return false
      }
      if (filters.relationshipScore === "below-50" && score >= 50) return false
    }

    if (filters.hasOpenOpportunity === "yes" && contact.openOpportunities <= 0) {
      return false
    }
    if (filters.hasOpenOpportunity === "no" && contact.openOpportunities > 0) {
      return false
    }

    if (filters.hasEmail === "yes" && !contact.email) return false
    if (filters.hasEmail === "no" && contact.email) return false

    if (filters.dateAdded !== "all" && contact.dateAdded) {
      const added = new Date(contact.dateAdded)
      const now = new Date()
      const days = Math.floor(
        (now.getTime() - added.getTime()) / (1000 * 60 * 60 * 24)
      )

      if (filters.dateAdded === "this-month") {
        if (
          added.getMonth() !== now.getMonth() ||
          added.getFullYear() !== now.getFullYear()
        ) {
          return false
        }
      }
      if (filters.dateAdded === "last-30" && days > 30) return false
      if (filters.dateAdded === "last-90" && days > 90) return false
    }

    return true
  })
}
