export type SettingsSectionId =
  | "profile"
  | "workspace"
  | "users"
  | "pipeline"
  | "tasks"
  | "notifications"
  | "integrations"
  | "email-templates"
  | "custom-fields"
  | "tags"
  | "security"
  | "api-keys"
  | "audit-logs"
  | "billing"

export type UserRole = "Admin" | "Manager" | "Sales" | "Viewer"

export type TeamMember = {
  id: string
  name: string
  email: string
  role: UserRole
  status: "Active" | "Invited"
  lastActive: string
}

export type RolePermissions = {
  role: UserRole
  create: boolean
  edit: boolean
  delete: boolean
  export: boolean
  manageUsers: boolean
  manageSettings: boolean
}

export type PipelineStage = {
  id: string
  name: string
  color: string
}

export type IntegrationId =
  | "google-account"
  | "google-calendar"
  | "gmail"
  | "google-drive"
  | "telegram"

export type Integration = {
  id: IntegrationId
  name: string
  connected: boolean
  lastSync?: string
  account?: string
}

export type EmailTemplate = {
  id: string
  name: string
  subject: string
  updatedAt: string
}

export type CustomFieldType = "text" | "number" | "date" | "dropdown" | "checkbox"

export type CustomField = {
  id: string
  entity: "Contacts" | "Organizations" | "Opportunities" | "Tasks"
  label: string
  type: CustomFieldType
  required: boolean
}

export type Tag = {
  id: string
  name: string
  color: string
  count: number
}

export type ApiKey = {
  id: string
  name: string
  prefix: string
  createdAt: string
  lastUsed?: string
}

export type AuditLogEntry = {
  id: string
  user: string
  action: string
  object: string
  date: string
  ip: string
}

export type ActiveSession = {
  id: string
  device: string
  location: string
  lastActive: string
  current?: boolean
}

export type LoginHistoryEntry = {
  id: string
  device: string
  location: string
  date: string
  status: "Success" | "Failed"
}

export type SettingsState = {
  profile: {
    fullName: string
    email: string
    phone: string
    jobTitle: string
    timezone: string
    language: string
    twoFactorEnabled: boolean
  }
  workspace: {
    name: string
    website: string
    address: string
    currency: string
    timezone: string
    dateFormat: string
  }
  notifications: {
    emailNotifications: boolean
    meetingReminders: boolean
    taskReminders: boolean
    opportunityUpdates: boolean
    dailySummary: boolean
    weeklySummary: boolean
    desktopNotifications: boolean
  }
  tasks: {
    defaultPriority: string
    reminderTime: string
    workingDays: string[]
    businessHoursStart: string
    businessHoursEnd: string
  }
  security: {
    twoFactorEnabled: boolean
    passwordMinLength: number
    requireSpecialChar: boolean
    sessionTimeout: string
  }
  webhooks: {
    url: string
    secret: string
  }
  teamMembers: TeamMember[]
  rolePermissions: RolePermissions[]
  pipelineStages: PipelineStage[]
  taskStatuses: string[]
  integrations: Integration[]
  emailTemplates: EmailTemplate[]
  customFields: CustomField[]
  tags: Tag[]
  apiKeys: ApiKey[]
  auditLogs: AuditLogEntry[]
  activeSessions: ActiveSession[]
  loginHistory: LoginHistoryEntry[]
}
