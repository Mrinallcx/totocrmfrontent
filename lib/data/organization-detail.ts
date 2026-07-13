import { defaultOrganizations } from "@/lib/data/organizations"
import type { Organization } from "@/lib/types/organization"
import type {
  OrganizationDetailData,
  OrgActivity,
  OrgContact,
  OrgDocument,
  OrgEmail,
  OrgMeeting,
  OrgNote,
  OrgOpportunity,
  OrgTask,
  RelatedOrganization,
} from "@/lib/types/organization-detail"

const STORAGE_KEY = "toto-crm-organizations"

const firstNames = [
  "John", "Sarah", "Michael", "Emma", "David", "Priya", "James", "Olivia",
  "Robert", "Aisha", "William", "Sophie", "Daniel", "Yuki", "Thomas", "Elena",
  "Richard", "Marcus",
]
const lastNames = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis",
  "Rodriguez", "Martinez", "Anderson", "Taylor", "Thomas", "Moore", "Jackson",
  "Martin", "Lee", "Thompson",
]
const titles = [
  "Managing Director", "Head of Investments", "Portfolio Manager",
  "VP Corporate Development", "Director of Strategy", "Chief Investment Officer",
  "Senior Analyst", "Partner", "Associate Director", "Head of Commodities",
  "Director of Research", "Principal", "Investment Director", "Senior VP",
  "Head of Alternatives", "Commodities Strategist", "Fund Manager", "Analyst",
]
const departments = [
  "Investments", "Commodities", "Corporate Development", "Strategy",
  "Research", "Private Markets", "Fixed Income", "Alternatives",
]

const activityTypes: OrgActivity["type"][] = [
  "email", "meeting", "call", "telegram", "note", "opportunity", "document", "calendar",
]

const activitySummaries = [
  "Quarterly review call with leadership team",
  "Sent updated pitch deck and market outlook",
  "Discussed SAFE structure and term sheet",
  "Shared commodity tokenization research",
  "Opportunity moved to Forecast stage",
  "Uploaded signed NDA and compliance docs",
  "Scheduled follow-up for investment committee",
  "Internal note: high priority institutional account",
  "Telegram exchange on gold market dynamics",
  "Investment memo circulated to partners",
]

const docTypes = [
  "Pitch Deck", "SAFE Agreement", "Investment Memo", "Contract", "NDA", "Presentation",
]

export function loadAllOrganizations(): Organization[] {
  if (typeof window === "undefined") return defaultOrganizations
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return defaultOrganizations
    const parsed = JSON.parse(stored) as Organization[]
    return parsed.length ? parsed : defaultOrganizations
  } catch {
    return defaultOrganizations
  }
}

export function getOrganizationById(id: string): Organization | undefined {
  return loadAllOrganizations().find((org) => org.id === id)
}

function hashId(id: string) {
  return id.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0)
}

function pick<T>(items: readonly T[], index: number): T {
  return items[index % items.length]
}

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "")
}

function generateContacts(org: Organization, seed: number): OrgContact[] {
  const count = Math.max(org.contacts, 18)
  return Array.from({ length: count }, (_, i) => {
    const first = pick(firstNames, seed + i)
    const last = pick(lastNames, seed + i + 3)
    const name = `${first} ${last}`
    return {
      id: `contact-${org.id}-${i + 1}`,
      name,
      title: pick(titles, seed + i),
      department: pick(departments, seed + i),
      email: `${first.toLowerCase()}.${last.toLowerCase()}@${slugify(org.name)}.com`,
      owner: org.owner,
      relationshipScore: 55 + ((seed + i * 7) % 45),
      lastContact: pick(["Today", "Yesterday", "2 days ago", "1 week ago", "2 weeks ago"], seed + i),
      status: pick(["Active", "Prospect", "Client"], seed + i),
    }
  })
}

function generateOpportunities(org: Organization, seed: number): OrgOpportunity[] {
  const count = Math.max(org.openOpportunities, 4)
  const stages = ["Lead", "Qualifying", "Forecast", "Pipeline", "Mandate Signed"]
  return Array.from({ length: count }, (_, i) => ({
    id: `opp-${org.id}-${i + 1}`,
    name: `${org.name} ${org.commodityFocus} Token ${i + 1}`,
    stage: pick(stages, seed + i),
    commodity: org.commodityFocus,
    dealSize: `$${20 + ((seed + i) % 8) * 5}M`,
    expectedFee: `$${0.4 + ((seed + i) % 5) * 0.2}M`,
    probability: 30 + ((seed + i * 11) % 60),
    owner: org.owner,
    closeDate: `Q${(i % 4) + 1} 2026`,
    status: i % 5 === 4 ? "Won" : "Open",
  }))
}

function generateActivities(org: Organization, seed: number): OrgActivity[] {
  return Array.from({ length: 26 }, (_, i) => ({
    id: `act-${org.id}-${i + 1}`,
    type: pick(activityTypes, seed + i),
    date: `Jul ${Math.max(1, 12 - Math.floor(i / 2))}, 2026`,
    time: `${9 + (i % 8)}:${i % 2 === 0 ? "00" : "30"} AM`,
    user: pick(["Steven", "Monty", "Mrinal", org.owner], seed + i),
    summary: `${pick(activitySummaries, seed + i)} — ${org.name}`,
  }))
}

function generateMeetings(org: Organization, seed: number): OrgMeeting[] {
  const upcoming = Array.from({ length: 3 }, (_, i) => ({
    id: `meet-up-${org.id}-${i}`,
    name: `${org.name} Strategy Review ${i + 1}`,
    date: `Jul ${15 + i}, 2026`,
    time: `${10 + i}:00 AM`,
    duration: "45 min",
    status: "Upcoming" as const,
    participants: [org.owner, "Monty", pick(firstNames, seed + i) + " " + pick(lastNames, seed + i)],
    notes: "Prepare commodity market update",
    actionItems: ["Send deck", "Confirm IC attendance"],
    calendarLink: "https://calendar.google.com",
  }))

  const past = Array.from({ length: 4 }, (_, i) => ({
    id: `meet-past-${org.id}-${i}`,
    name: `${org.name} Introductory Call`,
    date: `Jun ${20 + i}, 2026`,
    time: `${2 + i}:00 PM`,
    duration: "60 min",
    status: "Past" as const,
    participants: [org.owner, pick(firstNames, seed + i) + " " + pick(lastNames, seed + i)],
    notes: "Discussed partnership scope and next steps",
    actionItems: ["Follow up with term sheet"],
  }))

  return [...upcoming, ...past]
}

function generateEmails(org: Organization, seed: number): OrgEmail[] {
  return Array.from({ length: 8 }, (_, i) => ({
    id: `email-${org.id}-${i}`,
    subject: [
      `Re: ${org.commodityFocus} investment opportunity`,
      "Quarterly portfolio update",
      "Meeting follow-up and next steps",
      "SAFE documentation request",
      "Market outlook — institutional brief",
    ][i % 5],
    from: org.owner,
    to: `${pick(firstNames, seed + i).toLowerCase()}@${slugify(org.name)}.com`,
    date: `Jul ${10 - i}, 2026`,
    status: pick(["Sent", "Replied", "Opened"], seed + i),
  }))
}

function generateDocuments(org: Organization, seed: number): OrgDocument[] {
  const names = [
    `${org.name} Pitch Deck Q3`,
    "SAFE Agreement Draft",
    "Investment Memo — Tokenization",
    "Master Services Contract",
    "Mutual NDA",
    "Board Presentation",
    "Due Diligence Pack",
    "Term Sheet v2",
  ]
  return names.map((name, i) => ({
    id: `doc-${org.id}-${i}`,
    name,
    type: pick(docTypes, seed + i),
    uploadedAt: `Jun ${5 + i}, 2026`,
    size: `${1.2 + (i % 4) * 0.8} MB`,
  }))
}

function generateNotes(org: Organization, seed: number): OrgNote[] {
  return [
    {
      id: `note-${org.id}-1`,
      title: "Priority account",
      content: `${org.name} is a top-tier institutional relationship. Maintain weekly touchpoints and executive alignment.`,
      author: org.owner,
      date: "Jul 10, 2026",
      pinned: true,
    },
    {
      id: `note-${org.id}-2`,
      title: "IC preparation",
      content: "Investment committee reviewing gold-backed product line. Expect decision by end of month.",
      author: "Monty",
      date: "Jul 5, 2026",
    },
    {
      id: `note-${org.id}-3`,
      title: "Internal context",
      content: `Strong fit for ${org.commodityFocus} mandates. Legal review of SAFE in progress.`,
      author: org.owner,
      date: "Jun 28, 2026",
    },
  ]
}

function generateTasks(org: Organization, seed: number): OrgTask[] {
  return Array.from({ length: 4 }, (_, i) => ({
    id: `task-${org.id}-${i}`,
    title: [
      "Send updated term sheet",
      "Schedule IC presentation",
      "Confirm compliance documentation",
      "Prepare Q3 market brief",
    ][i],
    priority: pick(["High", "Medium", "Low"], seed + i),
    dueDate: `Jul ${18 + i}, 2026`,
  }))
}

function generateRelated(org: Organization, allOrgs: Organization[]): RelatedOrganization[] {
  return allOrgs
    .filter((o) => o.id !== org.id)
    .slice(0, 4)
    .map((o, i) => ({
      id: o.id,
      name: o.name,
      relationship: pick(["Partner", "Subsidiary", "Parent", "Similar"], i),
      type: o.type,
    }))
}

export function buildOrganizationDetail(org: Organization): OrganizationDetailData {
  const seed = hashId(org.id)
  const allOrgs = loadAllOrganizations()
  const contacts = generateContacts(org, seed)
  const opportunities = generateOpportunities(org, seed)

  const aiSummary =
    org.name === "BlackRock"
      ? "BlackRock is one of Toto's highest priority institutional relationships. There are 18 known contacts. 4 active opportunities. Last interaction occurred 2 days ago. Awaiting SAFE documentation."
      : `${org.name} is a ${org.relationshipHealth.toLowerCase()} institutional relationship in ${org.country}. There are ${contacts.length} known contacts and ${opportunities.length} active opportunities. Last interaction occurred ${org.lastInteraction.toLowerCase()}. ${org.requiresFollowUp ? "Follow-up is required this week." : "Relationship momentum is positive."}`

  return {
    headquarters: pick(["New York, USA", "London, UK", "Singapore", "Zurich, Switzerland", "Hong Kong"], seed),
    founded: `${1975 + (seed % 40)}`,
    companySize: pick(["10,000+", "5,000–10,000", "1,000–5,000", "500–1,000"], seed),
    source: pick(["Referral", "Conference", "Inbound", "Partner Intro", "Outbound"], seed),
    preferredCommunication: pick(["Email", "Phone", "Video Call", "In-person"], seed),
    nextFollowUp: pick(["Tomorrow", "In 3 days", "Next week", "Jul 18, 2026"], seed),
    expectedFees: org.name === "BlackRock" ? "$420K" : `$${120 + (seed % 8) * 50}K`,
    upcomingMeetingsCount: 3,
    aiSummary,
    followUpDate: pick(["Jul 15, 2026", "Jul 18, 2026", "Jul 22, 2026"], seed),
    followUpPriority: org.requiresFollowUp ? "High" : "Medium",
    followUpOwner: org.owner,
    status: org.status,
    keyDecisionMakers: contacts
      .sort((a, b) => b.relationshipScore - a.relationshipScore)
      .slice(0, 4),
    contacts,
    opportunities,
    activities: generateActivities(org, seed),
    meetings: generateMeetings(org, seed),
    emails: generateEmails(org, seed),
    documents: generateDocuments(org, seed),
    notes: generateNotes(org, seed),
    tasks: generateTasks(org, seed),
    relatedOrganizations: generateRelated(org, allOrgs),
    monthlyInteractions: [
      { month: "Feb", emails: 8, meetings: 3, calls: 5 },
      { month: "Mar", emails: 12, meetings: 4, calls: 6 },
      { month: "Apr", emails: 10, meetings: 5, calls: 4 },
      { month: "May", emails: 14, meetings: 6, calls: 7 },
      { month: "Jun", emails: 11, meetings: 4, calls: 5 },
      { month: "Jul", emails: 9, meetings: 3, calls: 4 },
    ],
    pipeline: [
      { stage: "Lead", count: 1, value: "$12M" },
      { stage: "Qualifying", count: 1, value: "$28M" },
      { stage: "Forecast", count: 1, value: "$45M" },
      { stage: "Pipeline", count: 1, value: "$60M" },
      { stage: "Mandate Signed", count: 0, value: "$0" },
      { stage: "Lost", count: 0, value: "$0" },
    ],
    contactGrowth: [
      { month: "Feb", contacts: 10 },
      { month: "Mar", contacts: 12 },
      { month: "Apr", contacts: 14 },
      { month: "May", contacts: 15 },
      { month: "Jun", contacts: 17 },
      { month: "Jul", contacts: org.contacts },
    ],
  }
}
