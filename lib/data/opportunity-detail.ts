import { defaultOpportunities } from "@/lib/data/opportunities"
import type { Opportunity } from "@/lib/types/opportunity"
import type {
  DecisionMaker,
  OppActivity,
  OppDocument,
  OppEmail,
  OppMeeting,
  OppNote,
  OppTask,
  OpportunityDetailData,
  PipelineHistoryEntry,
  RelatedContact,
} from "@/lib/types/opportunity-detail"
import { opportunityStages } from "@/lib/types/opportunity"

const STORAGE_KEY = "toto-crm-opportunities"

const firstNames = ["John", "Sarah", "Michael", "Emma", "David", "Priya", "James", "Olivia"]
const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis"]
const buyerRoles = ["Economic Buyer", "Decision Maker", "Champion", "Influencer", "Legal", "Finance"]

export function loadAllOpportunities(): Opportunity[] {
  if (typeof window === "undefined") return defaultOpportunities
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return defaultOpportunities
    const parsed = JSON.parse(stored) as Opportunity[]
    return parsed.length ? parsed : defaultOpportunities
  } catch {
    return defaultOpportunities
  }
}

export function getOpportunityById(id: string): Opportunity | undefined {
  return loadAllOpportunities().find((o) => o.id === id)
}

function hashId(id: string) {
  return id.split("").reduce((sum, c) => sum + c.charCodeAt(0), 0)
}

function pick<T>(items: readonly T[], i: number): T {
  return items[i % items.length]
}

function generateDecisionMakers(opp: Opportunity, seed: number): DecisionMaker[] {
  return Array.from({ length: 4 }, (_, i) => {
    const first = pick(firstNames, seed + i)
    const last = pick(lastNames, seed + i + 2)
    return {
      id: `dm-${opp.id}-${i}`,
      name: `${first} ${last}`,
      title: pick(["Managing Director", "CIO", "General Counsel", "VP Investments"], seed + i),
      buyerRole: pick(buyerRoles, seed + i),
      relationshipScore: 70 + ((seed + i * 5) % 28),
      contactId: `contact-${opp.organizationId}-${i + 1}`,
    }
  })
}

function generateActivities(opp: Opportunity, seed: number): OppActivity[] {
  const types: OppActivity["type"][] = [
    "email", "meeting", "call", "note", "document", "stage", "task", "update",
  ]
  const summaries = [
    "Shared updated pitch deck with legal team",
    "Stage moved to Forecast",
    "Follow-up call with economic buyer",
    "SAFE agreement sent for review",
    "Task completed: Prepare IC memo",
    "Opportunity probability updated to 85%",
    "Document uploaded: Investment Memo",
    "Meeting scheduled with decision committee",
  ]
  return Array.from({ length: 10 }, (_, i) => ({
    id: `act-${opp.id}-${i}`,
    type: pick(types, seed + i),
    date: `Jul ${12 - i}, 2026`,
    time: `${9 + (i % 6)}:30 AM`,
    user: opp.owner,
    summary: `${pick(summaries, seed + i)} — ${opp.name}`,
  }))
}

function generateMeetings(opp: Opportunity, seed: number): OppMeeting[] {
  const upcoming = Array.from({ length: 2 }, (_, i) => ({
    id: `meet-up-${opp.id}-${i}`,
    name: `${opp.organization} Deal Review`,
    date: `Jul ${16 + i}, 2026`,
    time: `${10 + i}:00 AM`,
    status: "Upcoming" as const,
    participants: [opp.owner, "Monty", pick(firstNames, seed + i) + " " + pick(lastNames, seed + i)],
    notes: "Review SAFE terms and timeline",
    actionItems: ["Send legal redlines", "Confirm IC date"],
    calendarLink: "https://calendar.google.com",
  }))
  const past = Array.from({ length: 3 }, (_, i) => ({
    id: `meet-past-${opp.id}-${i}`,
    name: `${opp.organization} Discovery Call`,
    date: `Jul ${5 + i}, 2026`,
    time: `${2 + i}:00 PM`,
    status: "Past" as const,
    participants: [opp.owner, pick(firstNames, seed + i) + " " + pick(lastNames, seed + i)],
    notes: "Aligned on deal structure and next steps",
    actionItems: ["Share term sheet"],
  }))
  return [...upcoming, ...past]
}

function generateEmails(opp: Opportunity, seed: number): OppEmail[] {
  return Array.from({ length: 12 }, (_, i) => ({
    id: `email-${opp.id}-${i}`,
    subject: [
      `Re: ${opp.commodity} tokenization — ${opp.organization}`,
      "SAFE agreement review",
      "Meeting follow-up and action items",
      "Investment committee materials",
    ][i % 4],
    from: opp.owner,
    to: `${pick(firstNames, seed + i).toLowerCase()}@${opp.organization.toLowerCase().replace(/\s+/g, "")}.com`,
    date: `Jul ${11 - i}, 2026`,
    status: pick(["Sent", "Replied", "Opened"], seed + i),
  }))
}

function generateDocuments(opp: Opportunity, seed: number): OppDocument[] {
  const names = ["Pitch Deck", "SAFE Agreement", "NDA", "Investment Memo", "Master Contract", "Board Presentation", "Due Diligence Pack", "Term Sheet"]
  const types = ["Pitch Deck", "SAFE", "NDA", "Investment Memo", "Contract", "Presentation"]
  return names.map((name, i) => ({
    id: `doc-${opp.id}-${i}`,
    name: `${opp.organization} — ${name}`,
    type: pick(types, seed + i),
    uploadedAt: `Jul ${3 + i}, 2026`,
    size: `${1 + (i % 3) * 0.5} MB`,
  }))
}

function generateTasks(opp: Opportunity, seed: number): OppTask[] {
  return Array.from({ length: 6 }, (_, i) => ({
    id: `task-${opp.id}-${i}`,
    title: [
      "Follow up with Legal",
      "Prepare IC presentation",
      "Send updated term sheet",
      "Schedule economic buyer call",
      "Upload compliance docs",
      "Review probability forecast",
    ][i],
    owner: pick(["Steven", "Monty", opp.owner], seed + i),
    dueDate: `Jul ${14 + i}, 2026`,
    priority: pick(["High", "Medium", "Low"], seed + i),
    status: i < 2 ? "Open" : pick(["Open", "In Progress", "Done"], seed + i),
  }))
}

function generatePipelineHistory(opp: Opportunity): PipelineHistoryEntry[] {
  const stageIndex = opportunityStages.indexOf(opp.stage)
  const activeStages = opportunityStages.slice(0, Math.max(stageIndex + 1, 3))
  return activeStages.map((stage, i) => ({
    stage,
    date: `Jun ${10 + i * 7}, 2026`,
    owner: opp.owner,
    duration: i === 0 ? "—" : `${7 + i * 3} days`,
  }))
}

export function buildOpportunityDetail(opp: Opportunity): OpportunityDetailData {
  const seed = hashId(opp.id)
  const isFlagship = opp.id === "opp-1"

  const aiSummary = isFlagship
    ? "BlackRock is interested in tokenized gold exposure. Economic buyer has been identified. SAFE agreement has been shared. Awaiting legal review. Expected close within 2 weeks."
    : `${opp.organization} is evaluating a ${opp.commodity.toLowerCase()} ${opp.dealType} opportunity. Current stage: ${opp.stage}. Probability at ${opp.probability}%. Next milestone: legal and IC review.`

  const meddic = [
    { key: "metrics", label: "Metrics", status: "Completed" as const, notes: "ROI and fee economics validated" },
    { key: "economicBuyer", label: "Economic Buyer", status: isFlagship ? "Completed" as const : "Pending" as const, notes: "CIO identified as economic buyer" },
    { key: "decisionCriteria", label: "Decision Criteria", status: "Completed" as const, notes: "Regulatory, liquidity, fee structure" },
    { key: "decisionProcess", label: "Decision Process", status: "Pending" as const, notes: "IC review scheduled" },
    { key: "identifyPain", label: "Identify Pain", status: "Completed" as const, notes: "Legacy infrastructure limits token exposure" },
    { key: "champion", label: "Champion", status: isFlagship ? "Completed" as const : "Pending" as const, notes: "VP Investments actively sponsoring" },
    { key: "competition", label: "Competition", status: "Missing" as const, notes: "Competitive landscape TBD" },
  ]

  const completed = meddic.filter((m) => m.status === "Completed").length
  const meddicScore = isFlagship ? 86 : Math.round((completed / meddic.length) * 100)

  const decisionMakers = generateDecisionMakers(opp, seed)

  return {
    aiSummary,
    nextAction: isFlagship ? "Follow-up with Legal" : "Schedule stakeholder call",
    nextActionDue: "Tomorrow",
    meddic,
    meddicScore,
    decisionMakers,
    activities: generateActivities(opp, seed),
    tasks: generateTasks(opp, seed),
    meetings: generateMeetings(opp, seed),
    emails: generateEmails(opp, seed),
    documents: generateDocuments(opp, seed).slice(0, 8),
    notes: [
      {
        id: `note-${opp.id}-1`,
        title: "Deal strategy",
        content: "Focus on SAFE structure. Legal review is the critical path.",
        author: opp.owner,
        date: "Jul 10, 2026",
        pinned: true,
      },
      {
        id: `note-${opp.id}-2`,
        title: "IC prep",
        content: "Prepare 12-slide deck with commodity thesis and fee model.",
        author: "Monty",
        date: "Jul 6, 2026",
      },
    ],
    pipelineHistory: generatePipelineHistory(opp),
    relatedContacts: decisionMakers.map((dm) => ({
      id: dm.id,
      name: dm.name,
      role: dm.buyerRole,
      contactId: dm.contactId,
    })),
    probabilityTrend: [
      { month: "Feb", probability: 40 },
      { month: "Mar", probability: 52 },
      { month: "Apr", probability: 61 },
      { month: "May", probability: 72 },
      { month: "Jun", probability: 78 },
      { month: "Jul", probability: opp.probability },
    ],
    activityTrend: [
      { month: "Feb", count: 4 },
      { month: "Mar", count: 6 },
      { month: "Apr", count: 8 },
      { month: "May", count: 7 },
      { month: "Jun", count: 9 },
      { month: "Jul", count: 10 },
    ],
    dealHealth: isFlagship ? 88 : 65 + (seed % 25),
    meetingCount: 5,
    emailCount: 12,
    taskCompletion: 67,
    priority: opp.priority,
  }
}
