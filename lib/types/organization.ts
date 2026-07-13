export const organizationTypes = [
  "Investment Fund",
  "Bank",
  "Exchange",
  "Broker",
  "Asset Manager",
  "Mining Company",
  "Commodity Producer",
  "Family Office",
  "VC",
  "Service Provider",
  "Law Firm",
  "Consultancy",
  "Media",
  "Government",
  "Other",
] as const

export const organizationStatuses = [
  "Active",
  "Prospect",
  "Partner",
  "Client",
  "Inactive",
] as const

export const commodityFocusOptions = [
  "Gold",
  "Silver",
  "Copper",
  "Lithium",
  "Nickel",
  "Energy",
  "Real Estate",
  "Mixed",
  "Other",
] as const

export const relationshipHealthLevels = [
  "Excellent",
  "Good",
  "Average",
  "Weak",
  "Inactive",
] as const

export const organizationIndustries = [
  "Asset Management",
  "Investment Banking",
  "Commercial Banking",
  "Commodities Trading",
  "Mining & Metals",
  "Private Equity",
  "Venture Capital",
  "Insurance",
  "Exchange & Clearing",
  "Legal Services",
  "Consulting",
  "Energy & Utilities",
  "Real Estate",
  "Government & Sovereign",
  "Media & Research",
] as const

export const orgCountries = [
  "USA",
  "United Kingdom",
  "Singapore",
  "Hong Kong",
  "Switzerland",
  "Australia",
  "Canada",
  "UAE",
  "Japan",
  "Germany",
  "Brazil",
  "South Africa",
] as const

export type OrganizationType = (typeof organizationTypes)[number]
export type OrganizationStatus = (typeof organizationStatuses)[number]
export type CommodityFocus = (typeof commodityFocusOptions)[number]
export type RelationshipHealth = (typeof relationshipHealthLevels)[number]
export type OrganizationIndustry = (typeof organizationIndustries)[number]

export type Organization = {
  id: string
  name: string
  type: OrganizationType
  industry: OrganizationIndustry
  commodityFocus: CommodityFocus
  country: string
  owner: string
  contacts: number
  openOpportunities: number
  lastInteraction: string
  relationshipScore: number
  relationshipHealth: RelationshipHealth
  status: OrganizationStatus
  tags: string[]
  website?: string
  dateAdded: string
  lastUpdated: string
  requiresFollowUp: boolean
}

export type OrganizationFilters = {
  search: string
  type: string
  industry: string
  commodityFocus: string
  country: string
  owner: string
  status: string
  tags: string
  openOpportunities: string
  relationshipHealth: string
  lastInteraction: string
}

export const defaultOrganizationFilters: OrganizationFilters = {
  search: "",
  type: "all",
  industry: "all",
  commodityFocus: "all",
  country: "all",
  owner: "all",
  status: "all",
  tags: "all",
  openOpportunities: "all",
  relationshipHealth: "all",
  lastInteraction: "all",
}

export function getRelationshipHealth(score: number): RelationshipHealth {
  if (score >= 90) return "Excellent"
  if (score >= 70) return "Good"
  if (score >= 50) return "Average"
  if (score >= 30) return "Weak"
  return "Inactive"
}

export function filterOrganizations(
  organizations: Organization[],
  filters: OrganizationFilters
): Organization[] {
  return organizations.filter((org) => {
    if (filters.search) {
      const query = filters.search.toLowerCase()
      if (!org.name.toLowerCase().includes(query)) return false
    }
    if (filters.type !== "all" && org.type !== filters.type) return false
    if (filters.industry !== "all" && org.industry !== filters.industry) {
      return false
    }
    if (
      filters.commodityFocus !== "all" &&
      org.commodityFocus !== filters.commodityFocus
    ) {
      return false
    }
    if (filters.country !== "all" && org.country !== filters.country) return false
    if (filters.owner !== "all" && org.owner !== filters.owner) return false
    if (filters.status !== "all" && org.status !== filters.status) return false
    if (
      filters.tags !== "all" &&
      !org.tags.some((tag) => tag === filters.tags)
    ) {
      return false
    }
    if (filters.relationshipHealth !== "all") {
      if (org.relationshipHealth !== filters.relationshipHealth) return false
    }
    if (filters.lastInteraction !== "all") {
      if (org.lastInteraction !== filters.lastInteraction) return false
    }
    if (filters.openOpportunities === "yes" && org.openOpportunities <= 0) {
      return false
    }
    if (filters.openOpportunities === "no" && org.openOpportunities > 0) {
      return false
    }
    return true
  })
}
