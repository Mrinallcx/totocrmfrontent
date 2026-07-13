export type ContactStatus = "Active" | "Prospect" | "Client" | "Inactive"

export type ContactActivity = {
  id: string
  type:
    | "email"
    | "meeting"
    | "call"
    | "telegram"
    | "note"
    | "opportunity"
    | "document"
    | "calendar"
  date: string
  time: string
  user: string
  summary: string
}

export type ContactNote = {
  id: string
  title: string
  content: string
  author: string
  date: string
  pinned?: boolean
  private?: boolean
}

export type ContactOpportunity = {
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

export type ContactMeeting = {
  id: string
  name: string
  date: string
  time: string
  status: "Upcoming" | "Completed" | "Cancelled"
  participants: string[]
  duration: string
  notes?: string
}

export type ContactEmail = {
  id: string
  subject: string
  from: string
  to: string
  date: string
  status: "Sent" | "Received" | "Draft"
}

export type ContactDocument = {
  id: string
  name: string
  type: string
  uploadedAt: string
  size: string
}

export type ContactTask = {
  id: string
  title: string
  dueDate: string
  priority: "High" | "Medium" | "Low"
  completed: boolean
}

export type RelatedContact = {
  id: string
  name: string
  title: string
  relationship: string
}

export type ContactDetailProfile = {
  department: string
  telegram: string
  linkedin: string
  city: string
  timezone: string
  contactSource: string
  lastUpdated: string
  status: ContactStatus
  preferredChannel: string
  contactFrequency: string
  lastMeeting: string
  lastEmail: string
  aiSummary: string
  meetingsThisMonth: number
  emailsSent: number
  tasksPending: number
  followUpDate: string
  followUpPriority: "High" | "Medium" | "Low"
  followUpStatusLabel: string
}

export type ContactDetailData = ContactDetailProfile & {
  activities: ContactActivity[]
  notes: ContactNote[]
  opportunities: ContactOpportunity[]
  meetings: ContactMeeting[]
  emails: ContactEmail[]
  documents: ContactDocument[]
  tasks: ContactTask[]
  relatedContacts: RelatedContact[]
  orgActivity: ContactActivity[]
}
