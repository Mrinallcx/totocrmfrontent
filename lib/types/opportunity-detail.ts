import type { OpportunityPriority, OpportunityStage } from "@/lib/types/opportunity"

export type MeddicStatus = "Completed" | "Pending" | "Missing"

export type MeddicField = {
  key: string
  label: string
  status: MeddicStatus
  notes: string
}

export type OppActivityType =
  | "email"
  | "meeting"
  | "call"
  | "telegram"
  | "note"
  | "document"
  | "calendar"
  | "stage"
  | "task"
  | "update"

export type OppActivity = {
  id: string
  type: OppActivityType
  date: string
  time: string
  user: string
  summary: string
}

export type DecisionMaker = {
  id: string
  name: string
  title: string
  buyerRole: string
  relationshipScore: number
  contactId: string
}

export type OppTask = {
  id: string
  title: string
  owner: string
  dueDate: string
  priority: string
  status: string
}

export type OppMeeting = {
  id: string
  name: string
  date: string
  time: string
  status: "Upcoming" | "Past"
  participants: string[]
  notes?: string
  actionItems?: string[]
  calendarLink?: string
}

export type OppEmail = {
  id: string
  subject: string
  from: string
  to: string
  date: string
  status: string
}

export type OppDocument = {
  id: string
  name: string
  type: string
  uploadedAt: string
  size: string
}

export type OppNote = {
  id: string
  title: string
  content: string
  author: string
  date: string
  pinned?: boolean
}

export type PipelineHistoryEntry = {
  stage: OpportunityStage
  date: string
  owner: string
  duration: string
}

export type RelatedContact = {
  id: string
  name: string
  role: string
  contactId: string
}

export type OpportunityDetailData = {
  aiSummary: string
  nextAction: string
  nextActionDue: string
  meddic: MeddicField[]
  meddicScore: number
  decisionMakers: DecisionMaker[]
  activities: OppActivity[]
  tasks: OppTask[]
  meetings: OppMeeting[]
  emails: OppEmail[]
  documents: OppDocument[]
  notes: OppNote[]
  pipelineHistory: PipelineHistoryEntry[]
  relatedContacts: RelatedContact[]
  probabilityTrend: { month: string; probability: number }[]
  activityTrend: { month: string; count: number }[]
  dealHealth: number
  meetingCount: number
  emailCount: number
  taskCompletion: number
  priority: OpportunityPriority
}
