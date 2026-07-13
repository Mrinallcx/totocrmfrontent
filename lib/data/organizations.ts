import type { Organization } from "@/lib/types/organization"
import {
  commodityFocusOptions,
  getRelationshipHealth,
  organizationIndustries,
  organizationStatuses,
  organizationTypes,
  orgCountries,
} from "@/lib/types/organization"

const companyNames = [
  "BlackRock",
  "Goldman Sachs",
  "HSBC",
  "JP Morgan",
  "UBS",
  "Temasek",
  "Trafigura",
  "Rio Tinto",
  "Glencore",
  "BHP",
  "Anglo American",
  "Vale",
  "Deutsche Bank",
  "Standard Chartered",
  "Morgan Stanley",
  "Barclays",
  "Credit Suisse",
  "Macquarie Group",
  "Vitol",
  "Mercuria",
  "Gunvor",
  "Cargill",
  "ADM",
  "Bunge",
  "Freeport-McMoRan",
  "Newmont",
  "Barrick Gold",
  "South32",
  "Fortescue Metals",
  "Albemarle",
  "SQM",
  "Pilbara Minerals",
  "LME",
  "CME Group",
  "ICE",
  "Singapore Exchange",
  "HKEX",
  "Nomura",
  "Mitsubishi UFJ",
  "BNP Paribas",
  "Société Générale",
  "ING Group",
  "ABN AMRO",
  "Rabobank",
  "Macquarie Asset Management",
  "Brookfield",
  "KKR",
  "Carlyle Group",
  "Apollo Global",
  "Bridgewater Associates",
]

const owners = ["Steven", "Monty", "Mrinal", "Alex", "Nina"]

const tagPool = [
  "Institutional",
  "Strategic",
  "Priority",
  "Gold",
  "Mining",
  "Trading",
  "Fund",
  "Banking",
  "APAC",
  "EMEA",
  "Americas",
  "Partner",
]

const lastInteractions = [
  "Today",
  "Yesterday",
  "2 days ago",
  "3 days ago",
  "5 days ago",
  "1 week ago",
  "2 weeks ago",
  "3 weeks ago",
  "1 month ago",
]

function pick<T>(items: readonly T[], index: number): T {
  return items[index % items.length]
}

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "")
}

function createOrganization(index: number): Organization {
  const name = companyNames[index]
  const score = 28 + ((index * 13) % 73)
  const openOpportunities = index % 4 === 0 ? 0 : (index % 5) + 1
  const contacts = 3 + ((index * 7) % 42)
  const addedDate = new Date()
  addedDate.setDate(addedDate.getDate() - (index % 365))
  const updatedDate = new Date()
  updatedDate.setDate(updatedDate.getDate() - (index % 30))

  return {
    id: `org-${index + 1}`,
    name,
    type: pick(organizationTypes, index),
    industry: pick(organizationIndustries, index + 2),
    commodityFocus: pick(commodityFocusOptions, index + 1),
    country: pick(orgCountries, index),
    owner: pick(owners, index),
    contacts,
    openOpportunities,
    lastInteraction: pick(lastInteractions, index),
    relationshipScore: score,
    relationshipHealth: getRelationshipHealth(score),
    status: pick(organizationStatuses, index),
    tags: [pick(tagPool, index), pick(tagPool, index + 4)].filter(
      (tag, i, arr) => arr.indexOf(tag) === i
    ),
    website: `https://www.${slugify(name)}.com`,
    dateAdded: addedDate.toISOString().split("T")[0],
    lastUpdated: updatedDate.toISOString().split("T")[0],
    requiresFollowUp: index % 7 === 0,
  }
}

export const defaultOrganizations: Organization[] = Array.from(
  { length: 50 },
  (_, i) => createOrganization(i)
)

export function getOrganizationFilterOptions(organizations: Organization[]) {
  return {
    owners: [...new Set(organizations.map((o) => o.owner))].sort(),
    industries: [...new Set(organizations.map((o) => o.industry))].sort(),
    countries: [...new Set(organizations.map((o) => o.country))].sort(),
    tags: [...new Set(organizations.flatMap((o) => o.tags))].sort(),
    lastInteractions: [
      ...new Set(organizations.map((o) => o.lastInteraction)),
    ].sort(),
  }
}

export function buildOrganizationPreview(org: Organization) {
  return {
    recentActivities: [
      {
        id: "1",
        summary: `Quarterly review call with ${org.owner}`,
        date: org.lastInteraction,
      },
      {
        id: "2",
        summary: `Sent commodity market outlook deck`,
        date: "1 week ago",
      },
      {
        id: "3",
        summary: `Updated opportunity pipeline — ${org.openOpportunities} active deal${org.openOpportunities === 1 ? "" : "s"}`,
        date: "2 weeks ago",
      },
    ],
    quickNotes: [
      `Key ${org.commodityFocus.toLowerCase()} focus institution in ${org.country}.`,
      `${org.contacts} contacts on file. Primary owner: ${org.owner}.`,
    ],
  }
}
