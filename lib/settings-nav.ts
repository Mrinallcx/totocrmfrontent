import type { SettingsSectionId } from "@/lib/types/settings"
import {
  Building2Icon,
  CreditCardIcon,
  FileTextIcon,
  GitBranchIcon,
  KeyIcon,
  ListTodoIcon,
  LockIcon,
  PlugIcon,
  ScrollTextIcon,
  ShieldIcon,
  TagIcon,
  UserCogIcon,
  UserIcon,
  BellIcon,
  Columns3Icon,
} from "lucide-react"

export const settingsNavItems: {
  id: SettingsSectionId
  label: string
  icon: React.ComponentType<{ className?: string }>
  optional?: boolean
}[] = [
  { id: "profile", label: "Profile", icon: UserIcon },
  { id: "workspace", label: "Workspace", icon: Building2Icon },
  { id: "users", label: "Users & Roles", icon: UserCogIcon },
  { id: "pipeline", label: "Pipeline", icon: GitBranchIcon },
  { id: "tasks", label: "Tasks", icon: ListTodoIcon },
  { id: "notifications", label: "Notifications", icon: BellIcon },
  { id: "integrations", label: "Integrations", icon: PlugIcon },
  { id: "email-templates", label: "Email Templates", icon: FileTextIcon },
  { id: "custom-fields", label: "Custom Fields", icon: Columns3Icon },
  { id: "tags", label: "Tags", icon: TagIcon },
  { id: "security", label: "Security", icon: ShieldIcon },
  { id: "api-keys", label: "API Keys", icon: KeyIcon },
  { id: "audit-logs", label: "Audit Logs", icon: ScrollTextIcon },
  { id: "billing", label: "Billing", icon: CreditCardIcon, optional: true },
]

export function isSettingsSectionId(value: string): value is SettingsSectionId {
  return settingsNavItems.some((item) => item.id === value)
}
