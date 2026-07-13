import type { OrganizationStatus } from "@/lib/types/organization"

export type OrgActivityType =
  | "email"
  | "meeting"
  | "call"
  | "telegram"
  | "note"
  | "opportunity"
  | "document"
  | "calendar"

export type OrgActivity = {
  id: string
  type: OrgActivityType
  date: string
  time: string
  user: string
  summary: string
}

export type OrgContact = {
  id: string
  name: string
  title: string
  department: string
  email: string
  owner: string
  relationshipScore: number
  lastContact: string
  status: string
}

export type OrgOpportunity = {
  id: string
  name: string
  stage: string
  commodity: string
  dealSize: string
  expectedFee: string
  probability: number
  owner: string
  closeDate: string
  status: string
}

export type OrgMeeting = {
  id: string
  name: string
  date: string
  time: string
  duration: string
  status: "Upcoming" | "Past"
  participants: string[]
  notes?: string
  actionItems?: string[]
  calendarLink?: string
}

export type OrgEmail = {
  id: string
  subject: string
  from: string
  to: string
  date: string
  status: string
}

export type OrgDocument = {
  id: string
  name: string
  type: string
  uploadedAt: string
  size: string
}

export type OrgNote = {
  id: string
  title: string
  content: string
  author: string
  date: string
  pinned?: boolean
}

export type OrgTask = {
  id: string
  title: string
  priority: string
  dueDate: string
}

export type RelatedOrganization = {
  id: string
  name: string
  relationship: string
  type: string
}

export type MonthlyInteraction = {
  month: string
  emails: number
  meetings: number
  calls: number
}

export type PipelineStage = {
  stage: string
  count: number
  value: string
}

export type ContactGrowthPoint = {
  month: string
  contacts: number
}

export type OrganizationDetailData = {
  headquarters: string
  founded: string
  companySize: string
  source: string
  preferredCommunication: string
  nextFollowUp: string
  expectedFees: string
  upcomingMeetingsCount: number
  aiSummary: string
  followUpDate: string
  followUpPriority: string
  followUpOwner: string
  keyDecisionMakers: OrgContact[]
  contacts: OrgContact[]
  opportunities: OrgOpportunity[]
  activities: OrgActivity[]
  meetings: OrgMeeting[]
  emails: OrgEmail[]
  documents: OrgDocument[]
  notes: OrgNote[]
  tasks: OrgTask[]
  relatedOrganizations: RelatedOrganization[]
  monthlyInteractions: MonthlyInteraction[]
  pipeline: PipelineStage[]
  contactGrowth: ContactGrowthPoint[]
  status: OrganizationStatus
}
