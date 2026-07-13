import type { Contact } from "@/lib/types/contact"
import {
  buyerRoles,
  commodities,
  contactCategories,
  countries,
  followUpStatuses,
} from "@/lib/types/contact"

const organizations = [
  "BlackRock",
  "Goldman Sachs",
  "HSBC",
  "JP Morgan",
  "Rio Tinto",
  "Glencore",
  "Trafigura",
  "UBS",
  "Standard Chartered",
  "Temasek",
]

const firstNames = [
  "John",
  "Sarah",
  "Michael",
  "Emma",
  "David",
  "Priya",
  "James",
  "Olivia",
  "Robert",
  "Aisha",
  "William",
  "Sophie",
  "Daniel",
  "Yuki",
  "Thomas",
  "Elena",
  "Richard",
  "Marcus",
  "Laura",
  "Chen",
]

const lastNames = [
  "Smith",
  "Johnson",
  "Williams",
  "Brown",
  "Jones",
  "Garcia",
  "Miller",
  "Davis",
  "Rodriguez",
  "Martinez",
  "Anderson",
  "Taylor",
  "Thomas",
  "Moore",
  "Jackson",
  "Martin",
  "Lee",
  "Thompson",
  "White",
  "Harris",
]

const jobTitles = [
  "Managing Director",
  "Head of Investments",
  "Portfolio Manager",
  "VP Corporate Development",
  "Director of Strategy",
  "Chief Investment Officer",
  "Senior Analyst",
  "Partner",
  "Associate Director",
  "Head of Commodities",
]

const owners = ["Steven", "Monty", "Mrinal", "Alex", "Nina"]

const tagPool = [
  "Gold",
  "Silver",
  "Real Estate",
  "Investor",
  "Fund",
  "Family Office",
  "Exchange",
  "Partner",
  "Media",
  "Institutional",
  "Commodities",
  "Energy",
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
]

const nextTouches = [
  "Today",
  "Tomorrow",
  "In 2 days",
  "Next week",
  "In 2 weeks",
  "—",
]

function pick<T>(items: readonly T[], index: number): T {
  return items[index % items.length]
}

function createContact(index: number): Contact {
  const firstName = pick(firstNames, index)
  const lastName = pick(lastNames, index + 3)
  const name = `${firstName} ${lastName}`
  const organization = pick(organizations, index)
  const score = 35 + ((index * 17) % 66)
  const hasEmail = index % 7 !== 0
  const openOpportunities = index % 3 === 0 ? 0 : (index % 4) + 1
  const addedDate = new Date()
  addedDate.setDate(addedDate.getDate() - (index % 120))

  return {
    id: `contact-${index + 1}`,
    name,
    jobTitle: pick(jobTitles, index),
    organization,
    category: pick(contactCategories, index),
    buyerRole: pick(buyerRoles, index + 2),
    owner: pick(owners, index),
    relationshipScore: score,
    lastInteraction: pick(lastInteractions, index),
    nextTouch: pick(nextTouches, index + 1),
    followUpStatus: pick(followUpStatuses, index),
    openOpportunities,
    tags: [pick(tagPool, index), pick(tagPool, index + 5)].filter(
      (tag, i, arr) => arr.indexOf(tag) === i
    ),
    email: hasEmail
      ? `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${organization.toLowerCase().replace(/\s+/g, "")}.com`
      : undefined,
    phone: `+1 212 555 ${String(1000 + index).slice(-4)}`,
    commodity: pick(commodities, index),
    country: pick(countries, index + 1),
    dateAdded: addedDate.toISOString().split("T")[0],
  }
}

export const defaultContacts: Contact[] = Array.from({ length: 50 }, (_, i) =>
  createContact(i)
)

export function assignContactIds(
  contacts: Array<Omit<Contact, "id"> & { id?: string }>,
  existing: Contact[]
): Contact[] {
  const maxId = existing.reduce((max, contact) => {
    const numeric = Number(contact.id.replace(/\D/g, ""))
    return Number.isNaN(numeric) ? max : Math.max(max, numeric)
  }, existing.length)

  return contacts.map((contact, index) => {
    const { id: _ignored, ...rest } = contact

    return {
      ...rest,
      openOpportunities: rest.openOpportunities ?? 0,
      tags: rest.tags ?? [],
      id: `contact-${maxId + index + 1}`,
    }
  })
}

export function getFilterOptions(contacts: Contact[]) {
  return {
    owners: [...new Set(contacts.map((c) => c.owner))].sort(),
    organizations: [...new Set(contacts.map((c) => c.organization))].sort(),
    tags: [...new Set(contacts.flatMap((c) => c.tags))].sort(),
    lastInteractions: [...new Set(contacts.map((c) => c.lastInteraction))],
    nextTouches: [...new Set(contacts.map((c) => c.nextTouch))],
  }
}
