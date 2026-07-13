import { defaultContacts } from "@/lib/data/contacts"
import type { Contact } from "@/lib/types/contact"
import type {
  ContactDetailData,
  ContactStatus,
} from "@/lib/types/contact-detail"

const STORAGE_KEY = "toto-crm-contacts"

export function loadAllContacts(): Contact[] {
  if (typeof window === "undefined") {
    return defaultContacts
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return defaultContacts
    const parsed = JSON.parse(stored) as Contact[]
    return parsed.length ? parsed : defaultContacts
  } catch {
    return defaultContacts
  }
}

export function getContactById(id: string): Contact | undefined {
  return loadAllContacts().find((contact) => contact.id === id)
}

function hashId(id: string) {
  return id.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0)
}

function getStatus(contact: Contact): ContactStatus {
  if (contact.followUpStatus === "Inactive") return "Inactive"
  if (contact.category === "Client") return "Client"
  if (contact.category === "Prospect") return "Prospect"
  return "Active"
}

export function buildContactDetail(contact: Contact): ContactDetailData {
  const seed = hashId(contact.id)
  const firstName = contact.name.split(" ")[0]

  return {
    department: ["Investments", "Commodities", "Corporate Development", "Strategy"][
      seed % 4
    ],
    telegram: `@${firstName.toLowerCase()}_institutional`,
    linkedin: `linkedin.com/in/${firstName.toLowerCase()}-${contact.organization.toLowerCase().replace(/\s+/g, "")}`,
    city: ["New York", "London", "Singapore", "Hong Kong", "Zurich"][seed % 5],
    timezone: ["EST", "GMT", "SGT", "HKT", "CET"][seed % 5],
    contactSource: ["Referral", "Conference", "Inbound", "Partner Intro", "Telegram"][
      seed % 5
    ],
    lastUpdated: "2 days ago",
    status: getStatus(contact),
    preferredChannel: ["Email", "Phone", "Telegram", "LinkedIn"][seed % 4],
    contactFrequency: ["Weekly", "Bi-weekly", "Monthly", "Quarterly"][seed % 4],
    lastMeeting: seed % 2 === 0 ? "1 week ago" : "3 weeks ago",
    lastEmail: contact.lastInteraction,
    aiSummary: `${contact.name} is the ${contact.jobTitle} at ${contact.organization}. Interested in ${contact.commodity ?? "tokenized commodities"}. Last contacted ${contact.lastInteraction.toLowerCase()}. ${contact.followUpStatus === "Awaiting Us" ? "Waiting for follow-up from our team." : "Relationship is progressing steadily."}`,
    meetingsThisMonth: 2 + (seed % 4),
    emailsSent: 4 + (seed % 8),
    tasksPending: 1 + (seed % 4),
    followUpDate: contact.nextTouch,
    followUpPriority: contact.followUpStatus === "Overdue" ? "High" : "Medium",
    followUpStatusLabel: contact.followUpStatus,
    activities: [
      {
        id: "a1",
        type: "email",
        date: "Jul 8, 2026",
        time: "10:30 AM",
        user: contact.owner,
        summary: `Sent investment deck to ${firstName}`,
      },
      {
        id: "a2",
        type: "meeting",
        date: "Jul 5, 2026",
        time: "3:00 PM",
        user: contact.owner,
        summary: "Introductory call — discussed commodity tokenization",
      },
      {
        id: "a3",
        type: "note",
        date: "Jul 3, 2026",
        time: "11:15 AM",
        user: "Monty",
        summary: "Strong interest in gold-backed products",
      },
      {
        id: "a4",
        type: "telegram",
        date: "Jul 1, 2026",
        time: "9:00 AM",
        user: contact.owner,
        summary: "Shared market update via Telegram",
      },
      {
        id: "a5",
        type: "opportunity",
        date: "Jun 28, 2026",
        time: "2:45 PM",
        user: "Mrinal",
        summary: "Opportunity moved to Forecast stage",
      },
    ],
    notes: [
      {
        id: "n1",
        title: "Priority follow-up",
        content:
          "Interested in SAFE structure. Requested updated term sheet before next meeting.",
        author: contact.owner,
        date: "Jul 8, 2026",
        pinned: true,
      },
      {
        id: "n2",
        title: "Internal context",
        content:
          "Key decision maker for commodities allocation. Prefer concise email updates.",
        author: "Monty",
        date: "Jul 2, 2026",
      },
      {
        id: "n3",
        title: "Private note",
        content: "Personal connection through Geneva conference — warm intro.",
        author: contact.owner,
        date: "Jun 20, 2026",
        private: true,
      },
    ],
    opportunities: [
      {
        id: "o1",
        name: `${contact.organization} Gold Token`,
        stage: "Forecast",
        commodity: contact.commodity ?? "Gold",
        dealSize: "$45M",
        expectedFee: "$1.2M",
        probability: 72,
        owner: contact.owner,
        closeDate: "Sep 30, 2026",
        status: "Open",
      },
      {
        id: "o2",
        name: `${contact.organization} Strategic Partnership`,
        stage: "Pipeline",
        commodity: "Multi-Asset",
        dealSize: "$12M",
        expectedFee: "$400K",
        probability: 45,
        owner: "Monty",
        closeDate: "Nov 15, 2026",
        status: "Open",
      },
    ],
    meetings: [
      {
        id: "m1",
        name: "Quarterly Review",
        date: "Jul 18, 2026",
        time: "2:00 PM",
        status: "Upcoming",
        participants: [contact.name, contact.owner, "Monty"],
        duration: "45 min",
      },
      {
        id: "m2",
        name: "Product Walkthrough",
        date: "Jul 5, 2026",
        time: "3:00 PM",
        status: "Completed",
        participants: [contact.name, contact.owner],
        duration: "30 min",
        notes: "Positive reception. Requested technical documentation.",
      },
    ],
    emails: [
      {
        id: "e1",
        subject: "Re: Tokenized Commodities Overview",
        from: contact.owner,
        to: contact.email ?? `${firstName.toLowerCase()}@${contact.organization.toLowerCase().replace(/\s+/g, "")}.com`,
        date: "Jul 8, 2026",
        status: "Sent",
      },
      {
        id: "e2",
        subject: "Meeting Confirmation — Jul 18",
        from: contact.email ?? contact.name,
        to: contact.owner,
        date: "Jul 7, 2026",
        status: "Received",
      },
      {
        id: "e3",
        subject: "Draft: Follow-up on SAFE terms",
        from: contact.owner,
        to: contact.email ?? contact.name,
        date: "Jul 9, 2026",
        status: "Draft",
      },
    ],
    documents: [
      { id: "d1", name: "Pitch Deck Q3.pdf", type: "Pitch Deck", uploadedAt: "Jul 1, 2026", size: "4.2 MB" },
      { id: "d2", name: "SAFE Agreement.docx", type: "SAFE Agreement", uploadedAt: "Jun 22, 2026", size: "1.1 MB" },
      { id: "d3", name: "Investment Memo.pdf", type: "Investment Memo", uploadedAt: "Jun 15, 2026", size: "2.8 MB" },
      { id: "d4", name: "NDA Signed.pdf", type: "NDA", uploadedAt: "May 30, 2026", size: "890 KB" },
    ],
    tasks: [
      { id: "t1", title: "Send updated deck", dueDate: "Tomorrow", priority: "High", completed: false },
      { id: "t2", title: "Follow-up email on SAFE", dueDate: "Jul 15, 2026", priority: "Medium", completed: false },
      { id: "t3", title: "Book intro with tech team", dueDate: "Jul 20, 2026", priority: "Low", completed: false },
    ],
    relatedContacts: defaultContacts
      .filter((c) => c.organization === contact.organization && c.id !== contact.id)
      .slice(0, 4)
      .map((c) => ({
        id: c.id,
        name: c.name,
        title: c.jobTitle,
        relationship: `${c.relationshipScore}%`,
      })),
    orgActivity: [
      {
        id: "oa1",
        type: "meeting",
        date: "Jul 5, 2026",
        time: "3:00 PM",
        user: contact.owner,
        summary: `Team meeting with ${contact.organization}`,
      },
      {
        id: "oa2",
        type: "email",
        date: "Jul 3, 2026",
        time: "11:00 AM",
        user: "Monty",
        summary: `Group email thread with ${contact.organization} leadership`,
      },
      {
        id: "oa3",
        type: "opportunity",
        date: "Jun 28, 2026",
        time: "4:30 PM",
        user: "Mrinal",
        summary: "New opportunity created for organization",
      },
    ],
  }
}
