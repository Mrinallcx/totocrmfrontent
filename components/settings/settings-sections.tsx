"use client"

import * as React from "react"
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core"
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { toast } from "sonner"

import {
  DangerZoneCard,
  SettingCard,
  SettingRow,
  SettingsField,
  SettingsSectionHeader,
  SettingsSwitch,
} from "@/components/settings/settings-primitives"
import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { SettingsState, SettingsSectionId } from "@/lib/types/settings"
import { cn } from "@/lib/utils"
import {
  GripVerticalIcon,
  CreditCardIcon,
  PencilIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react"

type SectionProps = {
  settings: SettingsState
  updateSettings: React.Dispatch<React.SetStateAction<SettingsState>>
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

function SortableStageRow({
  stage,
  onColorChange,
  onDelete,
}: {
  stage: SettingsState["pipelineStages"][number]
  onColorChange: (color: string) => void
  onDelete: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: stage.id })

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className={cn(
        "flex items-center gap-2 rounded-lg border bg-card px-2 py-2",
        isDragging && "opacity-60 shadow-sm"
      )}
    >
      <button
        type="button"
        className="cursor-grab text-muted-foreground hover:text-foreground"
        {...attributes}
        {...listeners}
      >
        <GripVerticalIcon className="size-4" />
      </button>
      <span
        className="size-3 shrink-0 rounded-full"
        style={{ backgroundColor: stage.color }}
      />
      <span className="min-w-0 flex-1 text-sm font-medium">{stage.name}</span>
      <Input
        type="color"
        value={stage.color}
        onChange={(e) => onColorChange(e.target.value)}
        className="h-8 w-10 cursor-pointer border-0 p-0 shadow-none"
        aria-label={`Color for ${stage.name}`}
      />
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={onDelete}
        disabled={stage.name === "Lost"}
      >
        <Trash2Icon />
      </Button>
    </div>
  )
}

export function ProfileSection({ settings, updateSettings }: SectionProps) {
  const { profile } = settings

  return (
    <div className="space-y-6">
      <SettingsSectionHeader
        title="Profile"
        description="Manage your personal account details and security."
      />

      <SettingCard title="Profile photo">
        <div className="flex items-center gap-4 py-1">
          <Avatar className="size-16 rounded-xl">
            <AvatarFallback className="rounded-xl text-lg">
              {getInitials(profile.fullName)}
            </AvatarFallback>
          </Avatar>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              Upload photo
            </Button>
            <Button size="sm" variant="ghost">
              Remove
            </Button>
          </div>
        </div>
      </SettingCard>

      <SettingCard title="Personal information">
        <div className="grid gap-4 py-1 sm:grid-cols-2">
          <SettingsField label="Full name">
            <Input
              value={profile.fullName}
              onChange={(e) =>
                updateSettings((s) => ({
                  ...s,
                  profile: { ...s.profile, fullName: e.target.value },
                }))
              }
            />
          </SettingsField>
          <SettingsField label="Email">
            <Input
              type="email"
              value={profile.email}
              onChange={(e) =>
                updateSettings((s) => ({
                  ...s,
                  profile: { ...s.profile, email: e.target.value },
                }))
              }
            />
          </SettingsField>
          <SettingsField label="Phone">
            <Input
              value={profile.phone}
              onChange={(e) =>
                updateSettings((s) => ({
                  ...s,
                  profile: { ...s.profile, phone: e.target.value },
                }))
              }
            />
          </SettingsField>
          <SettingsField label="Job title">
            <Input
              value={profile.jobTitle}
              onChange={(e) =>
                updateSettings((s) => ({
                  ...s,
                  profile: { ...s.profile, jobTitle: e.target.value },
                }))
              }
            />
          </SettingsField>
          <SettingsField label="Timezone">
            <Select
              value={profile.timezone}
              onValueChange={(v) =>
                v &&
                updateSettings((s) => ({
                  ...s,
                  profile: { ...s.profile, timezone: v },
                }))
              }
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Europe/London">Europe/London</SelectItem>
                <SelectItem value="Asia/Kolkata">Asia/Kolkata</SelectItem>
                <SelectItem value="America/New_York">America/New_York</SelectItem>
              </SelectContent>
            </Select>
          </SettingsField>
          <SettingsField label="Language">
            <Select
              value={profile.language}
              onValueChange={(v) =>
                v &&
                updateSettings((s) => ({
                  ...s,
                  profile: { ...s.profile, language: v },
                }))
              }
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="English (UK)">English (UK)</SelectItem>
                <SelectItem value="English (US)">English (US)</SelectItem>
              </SelectContent>
            </Select>
          </SettingsField>
        </div>
      </SettingCard>

      <SettingCard title="Security">
        <SettingRow label="Change password" description="Update your account password.">
          <Button size="sm" variant="outline">
            Change password
          </Button>
        </SettingRow>
        <SettingRow
          label="Two-factor authentication"
          description="Add an extra layer of security to your account."
        >
          <SettingsSwitch
            checked={profile.twoFactorEnabled}
            onCheckedChange={(checked) =>
              updateSettings((s) => ({
                ...s,
                profile: { ...s.profile, twoFactorEnabled: checked },
              }))
            }
          />
        </SettingRow>
      </SettingCard>
    </div>
  )
}

export function WorkspaceSection({ settings, updateSettings }: SectionProps) {
  const { workspace } = settings

  return (
    <div className="space-y-6">
      <SettingsSectionHeader
        title="Workspace"
        description="Configure your company workspace and regional defaults."
      />

      <SettingCard title="Company details">
        <div className="grid gap-4 py-1 sm:grid-cols-2">
          <SettingsField label="Workspace name" className="sm:col-span-2">
            <Input
              value={workspace.name}
              onChange={(e) =>
                updateSettings((s) => ({
                  ...s,
                  workspace: { ...s.workspace, name: e.target.value },
                }))
              }
            />
          </SettingsField>
          <SettingsField label="Company logo" className="sm:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-lg border bg-muted text-xs font-semibold">
                TF
              </div>
              <Button size="sm" variant="outline">
                Upload logo
              </Button>
            </div>
          </SettingsField>
          <SettingsField label="Company website" className="sm:col-span-2">
            <Input
              value={workspace.website}
              onChange={(e) =>
                updateSettings((s) => ({
                  ...s,
                  workspace: { ...s.workspace, website: e.target.value },
                }))
              }
            />
          </SettingsField>
          <SettingsField label="Company address" className="sm:col-span-2">
            <Input
              value={workspace.address}
              onChange={(e) =>
                updateSettings((s) => ({
                  ...s,
                  workspace: { ...s.workspace, address: e.target.value },
                }))
              }
            />
          </SettingsField>
        </div>
      </SettingCard>

      <SettingCard title="Regional defaults">
        <div className="grid gap-4 py-1 sm:grid-cols-2">
          <SettingsField label="Default currency">
            <Select
              value={workspace.currency}
              onValueChange={(v) =>
                v &&
                updateSettings((s) => ({
                  ...s,
                  workspace: { ...s.workspace, currency: v },
                }))
              }
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="GBP">GBP</SelectItem>
                <SelectItem value="USD">USD</SelectItem>
                <SelectItem value="EUR">EUR</SelectItem>
              </SelectContent>
            </Select>
          </SettingsField>
          <SettingsField label="Default timezone">
            <Select
              value={workspace.timezone}
              onValueChange={(v) =>
                v &&
                updateSettings((s) => ({
                  ...s,
                  workspace: { ...s.workspace, timezone: v },
                }))
              }
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Europe/London">Europe/London</SelectItem>
                <SelectItem value="Asia/Kolkata">Asia/Kolkata</SelectItem>
              </SelectContent>
            </Select>
          </SettingsField>
          <SettingsField label="Date format" className="sm:col-span-2">
            <Select
              value={workspace.dateFormat}
              onValueChange={(v) =>
                v &&
                updateSettings((s) => ({
                  ...s,
                  workspace: { ...s.workspace, dateFormat: v },
                }))
              }
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
              </SelectContent>
            </Select>
          </SettingsField>
        </div>
      </SettingCard>
    </div>
  )
}

export function UsersSection({ settings }: SectionProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <SettingsSectionHeader
          title="Users & Roles"
          description="Invite teammates and manage role permissions."
        />
        <Button size="sm">
          <PlusIcon data-icon="inline-start" />
          Invite user
        </Button>
      </div>

      <SettingCard title="Team members">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last active</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {settings.teamMembers.map((member) => (
              <TableRow key={member.id}>
                <TableCell>
                  <div>
                    <p className="font-medium">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.email}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{member.role}</Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={
                      member.status === "Active"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border-amber-200 bg-amber-50 text-amber-700"
                    }
                  >
                    {member.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {member.lastActive}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </SettingCard>

      <SettingCard title="Role permissions">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Role</TableHead>
              <TableHead>Create</TableHead>
              <TableHead>Edit</TableHead>
              <TableHead>Delete</TableHead>
              <TableHead>Export</TableHead>
              <TableHead>Users</TableHead>
              <TableHead>Settings</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {settings.rolePermissions.map((role) => (
              <TableRow key={role.role}>
                <TableCell className="font-medium">{role.role}</TableCell>
                <TableCell><Checkbox checked={role.create} disabled /></TableCell>
                <TableCell><Checkbox checked={role.edit} disabled /></TableCell>
                <TableCell><Checkbox checked={role.delete} disabled /></TableCell>
                <TableCell><Checkbox checked={role.export} disabled /></TableCell>
                <TableCell><Checkbox checked={role.manageUsers} disabled /></TableCell>
                <TableCell><Checkbox checked={role.manageSettings} disabled /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </SettingCard>
    </div>
  )
}

export function PipelineSection({ settings, updateSettings }: SectionProps) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    updateSettings((s) => {
      const oldIndex = s.pipelineStages.findIndex((st) => st.id === active.id)
      const newIndex = s.pipelineStages.findIndex((st) => st.id === over.id)
      return {
        ...s,
        pipelineStages: arrayMove(s.pipelineStages, oldIndex, newIndex),
      }
    })
  }

  return (
    <div className="space-y-6">
      <SettingsSectionHeader
        title="Pipeline"
        description="Manage pipeline stages, order, and colors."
      />

      <SettingCard title="Pipeline stages" description="Drag to reorder stages.">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={settings.pipelineStages.map((s) => s.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-2 py-1">
              {settings.pipelineStages.map((stage) => (
                <SortableStageRow
                  key={stage.id}
                  stage={stage}
                  onColorChange={(color) =>
                    updateSettings((s) => ({
                      ...s,
                      pipelineStages: s.pipelineStages.map((st) =>
                        st.id === stage.id ? { ...st, color } : st
                      ),
                    }))
                  }
                  onDelete={() =>
                    updateSettings((s) => ({
                      ...s,
                      pipelineStages: s.pipelineStages.filter(
                        (st) => st.id !== stage.id
                      ),
                    }))
                  }
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
        <div className="pt-3">
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              updateSettings((s) => ({
                ...s,
                pipelineStages: [
                  ...s.pipelineStages,
                  {
                    id: `stage-${Date.now()}`,
                    name: "New Stage",
                    color: "#64748b",
                  },
                ],
              }))
            }
          >
            <PlusIcon data-icon="inline-start" />
            Add stage
          </Button>
        </div>
      </SettingCard>
    </div>
  )
}

export function TasksSection({ settings, updateSettings }: SectionProps) {
  const { tasks } = settings
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

  return (
    <div className="space-y-6">
      <SettingsSectionHeader
        title="Tasks"
        description="Configure task defaults, reminders, and working hours."
      />

      <SettingCard title="Task defaults">
        <div className="grid gap-4 py-1 sm:grid-cols-2">
          <SettingsField label="Default task priority">
            <Select
              value={tasks.defaultPriority}
              onValueChange={(v) =>
                v &&
                updateSettings((s) => ({
                  ...s,
                  tasks: { ...s.tasks, defaultPriority: v },
                }))
              }
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </SelectContent>
            </Select>
          </SettingsField>
          <SettingsField label="Reminder time">
            <Input
              type="time"
              value={tasks.reminderTime}
              onChange={(e) =>
                updateSettings((s) => ({
                  ...s,
                  tasks: { ...s.tasks, reminderTime: e.target.value },
                }))
              }
            />
          </SettingsField>
        </div>
      </SettingCard>

      <SettingCard title="Task statuses">
        <div className="flex flex-wrap gap-2 py-1">
          {settings.taskStatuses.map((status) => (
            <Badge key={status} variant="outline">
              {status}
            </Badge>
          ))}
        </div>
      </SettingCard>

      <SettingCard title="Working schedule">
        <SettingsField label="Working days">
          <div className="flex flex-wrap gap-2">
            {days.map((day) => {
              const active = tasks.workingDays.includes(day)
              return (
                <Button
                  key={day}
                  type="button"
                  size="sm"
                  variant={active ? "default" : "outline"}
                  onClick={() =>
                    updateSettings((s) => ({
                      ...s,
                      tasks: {
                        ...s.tasks,
                        workingDays: active
                          ? s.tasks.workingDays.filter((d) => d !== day)
                          : [...s.tasks.workingDays, day],
                      },
                    }))
                  }
                >
                  {day}
                </Button>
              )
            })}
          </div>
        </SettingsField>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <SettingsField label="Business hours start">
            <Input
              type="time"
              value={tasks.businessHoursStart}
              onChange={(e) =>
                updateSettings((s) => ({
                  ...s,
                  tasks: { ...s.tasks, businessHoursStart: e.target.value },
                }))
              }
            />
          </SettingsField>
          <SettingsField label="Business hours end">
            <Input
              type="time"
              value={tasks.businessHoursEnd}
              onChange={(e) =>
                updateSettings((s) => ({
                  ...s,
                  tasks: { ...s.tasks, businessHoursEnd: e.target.value },
                }))
              }
            />
          </SettingsField>
        </div>
      </SettingCard>
    </div>
  )
}

export function NotificationsSection({ settings, updateSettings }: SectionProps) {
  const { notifications } = settings
  const items: {
    key: keyof typeof notifications
    label: string
    description: string
  }[] = [
    {
      key: "emailNotifications",
      label: "Email notifications",
      description: "Receive updates via email.",
    },
    {
      key: "meetingReminders",
      label: "Meeting reminders",
      description: "Get reminded before scheduled meetings.",
    },
    {
      key: "taskReminders",
      label: "Task reminders",
      description: "Alerts for upcoming and overdue tasks.",
    },
    {
      key: "opportunityUpdates",
      label: "Opportunity updates",
      description: "Stage changes and deal activity.",
    },
    {
      key: "dailySummary",
      label: "Daily summary",
      description: "Morning digest of CRM activity.",
    },
    {
      key: "weeklySummary",
      label: "Weekly summary",
      description: "Weekly pipeline and follow-up report.",
    },
    {
      key: "desktopNotifications",
      label: "Desktop notifications",
      description: "Browser push notifications.",
    },
  ]

  return (
    <div className="space-y-6">
      <SettingsSectionHeader
        title="Notifications"
        description="Choose what you want to be notified about."
      />

      <SettingCard title="Notification preferences">
        {items.map((item) => (
          <SettingRow key={item.key} label={item.label} description={item.description}>
            <SettingsSwitch
              checked={notifications[item.key]}
              onCheckedChange={(checked) =>
                updateSettings((s) => ({
                  ...s,
                  notifications: { ...s.notifications, [item.key]: checked },
                }))
              }
            />
          </SettingRow>
        ))}
      </SettingCard>
    </div>
  )
}

export function IntegrationsSection({ settings, updateSettings }: SectionProps) {
  return (
    <div className="space-y-6">
      <SettingsSectionHeader
        title="Integrations"
        description="Connect external services to Toto CRM."
      />

      <SettingCard title="Connected services">
        {settings.integrations.map((integration) => (
          <SettingRow
            key={integration.id}
            label={integration.name}
            description={
              integration.connected
                ? `${integration.account ?? "Connected"} · Last sync ${integration.lastSync}`
                : "Not connected"
            }
          >
            <div className="flex gap-2">
              {integration.connected ? (
                <>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => toast.message(`Reconnecting ${integration.name}`)}
                  >
                    Reconnect
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      updateSettings((s) => ({
                        ...s,
                        integrations: s.integrations.map((i) =>
                          i.id === integration.id
                            ? { ...i, connected: false, account: undefined, lastSync: undefined }
                            : i
                        ),
                      }))
                    }
                  >
                    Disconnect
                  </Button>
                </>
              ) : (
                <Button
                  size="sm"
                  onClick={() =>
                    updateSettings((s) => ({
                      ...s,
                      integrations: s.integrations.map((i) =>
                        i.id === integration.id
                          ? {
                              ...i,
                              connected: true,
                              account: "Connected account",
                              lastSync: "Just now",
                            }
                          : i
                      ),
                    }))
                  }
                >
                  Connect
                </Button>
              )}
            </div>
          </SettingRow>
        ))}
      </SettingCard>
    </div>
  )
}

export function EmailTemplatesSection({ settings }: SectionProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <SettingsSectionHeader
          title="Email Templates"
          description="Manage reusable email templates for outreach."
        />
        <Button size="sm">
          <PlusIcon data-icon="inline-start" />
          Create template
        </Button>
      </div>

      <SettingCard title="Templates">
        {settings.emailTemplates.map((template) => (
          <SettingRow
            key={template.id}
            label={template.name}
            description={`${template.subject} · Updated ${template.updatedAt}`}
          >
            <div className="flex gap-2">
              <Button size="sm" variant="outline">
                <PencilIcon />
                Edit
              </Button>
              <Button size="sm" variant="ghost">
                <Trash2Icon />
              </Button>
            </div>
          </SettingRow>
        ))}
      </SettingCard>
    </div>
  )
}

export function CustomFieldsSection({ settings }: SectionProps) {
  const entities = ["Contacts", "Organizations", "Opportunities", "Tasks"] as const

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <SettingsSectionHeader
          title="Custom Fields"
          description="Add custom data fields to CRM objects."
        />
        <Button size="sm">
          <PlusIcon data-icon="inline-start" />
          Add field
        </Button>
      </div>

      {entities.map((entity) => (
        <SettingCard key={entity} title={entity}>
          {settings.customFields
            .filter((field) => field.entity === entity)
            .map((field) => (
              <SettingRow
                key={field.id}
                label={field.label}
                description={`Type: ${field.type}${field.required ? " · Required" : ""}`}
              >
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    Edit
                  </Button>
                  <Button size="sm" variant="ghost">
                    <Trash2Icon />
                  </Button>
                </div>
              </SettingRow>
            ))}
          {settings.customFields.filter((f) => f.entity === entity).length === 0 ? (
            <p className="py-2 text-sm text-muted-foreground">No custom fields yet.</p>
          ) : null}
        </SettingCard>
      ))}
    </div>
  )
}

export function TagsSection({ settings }: SectionProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <SettingsSectionHeader
          title="Tags"
          description="Organize records with colored tags."
        />
        <Button size="sm">
          <PlusIcon data-icon="inline-start" />
          Create tag
        </Button>
      </div>

      <SettingCard title="All tags">
        {settings.tags.map((tag) => (
          <SettingRow
            key={tag.id}
            label={tag.name}
            description={`${tag.count} records`}
          >
            <div className="flex items-center gap-2">
              <Input
                type="color"
                value={tag.color}
                readOnly
                className="h-8 w-10 border-0 p-0 shadow-none"
                aria-label={`Color for ${tag.name}`}
              />
              <Button size="sm" variant="outline">
                Rename
              </Button>
              <Button size="sm" variant="ghost">
                <Trash2Icon />
              </Button>
            </div>
          </SettingRow>
        ))}
      </SettingCard>
    </div>
  )
}

export function SecuritySection({ settings, updateSettings }: SectionProps) {
  const { security } = settings

  return (
    <div className="space-y-6">
      <SettingsSectionHeader
        title="Security"
        description="Protect your account and monitor access."
      />

      <SettingCard title="Authentication">
        <SettingRow
          label="Two-factor authentication"
          description="Require a verification code when signing in."
        >
          <SettingsSwitch
            checked={security.twoFactorEnabled}
            onCheckedChange={(checked) =>
              updateSettings((s) => ({
                ...s,
                security: { ...s.security, twoFactorEnabled: checked },
              }))
            }
          />
        </SettingRow>
      </SettingCard>

      <SettingCard title="Active sessions">
        {settings.activeSessions.map((session) => (
          <SettingRow
            key={session.id}
            label={session.device}
            description={`${session.location} · ${session.lastActive}`}
          >
            {session.current ? (
              <Badge variant="outline">Current</Badge>
            ) : (
              <Button size="sm" variant="outline">
                Revoke
              </Button>
            )}
          </SettingRow>
        ))}
      </SettingCard>

      <SettingCard title="Login history">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Device</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {settings.loginHistory.map((entry) => (
              <TableRow key={entry.id}>
                <TableCell>{entry.device}</TableCell>
                <TableCell>{entry.location}</TableCell>
                <TableCell className="text-muted-foreground">{entry.date}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={
                      entry.status === "Success"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border-red-200 bg-red-50 text-red-700"
                    }
                  >
                    {entry.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </SettingCard>

      <SettingCard title="Password policy">
        <SettingRow label="Minimum password length">
          <Input
            type="number"
            min={8}
            value={security.passwordMinLength}
            onChange={(e) =>
              updateSettings((s) => ({
                ...s,
                security: {
                  ...s.security,
                  passwordMinLength: Number(e.target.value),
                },
              }))
            }
            className="w-20"
          />
        </SettingRow>
        <SettingRow
          label="Require special character"
          description="Passwords must include a symbol."
        >
          <SettingsSwitch
            checked={security.requireSpecialChar}
            onCheckedChange={(checked) =>
              updateSettings((s) => ({
                ...s,
                security: { ...s.security, requireSpecialChar: checked },
              }))
            }
          />
        </SettingRow>
        <SettingRow label="Session timeout">
          <Select
            value={security.sessionTimeout}
            onValueChange={(v) =>
              v &&
              updateSettings((s) => ({
                ...s,
                security: { ...s.security, sessionTimeout: v },
              }))
            }
          >
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="1 day">1 day</SelectItem>
              <SelectItem value="7 days">7 days</SelectItem>
              <SelectItem value="30 days">30 days</SelectItem>
            </SelectContent>
          </Select>
        </SettingRow>
      </SettingCard>
    </div>
  )
}

export function ApiKeysSection({ settings, updateSettings }: SectionProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <SettingsSectionHeader
          title="API Keys"
          description="Manage API access and webhooks."
        />
        <Button
          size="sm"
          onClick={() => toast.success("API key generated")}
        >
          Generate API key
        </Button>
      </div>

      <SettingCard title="API keys">
        {settings.apiKeys.map((key) => (
          <SettingRow
            key={key.id}
            label={key.name}
            description={`${key.prefix}•••••• · Created ${key.createdAt}${key.lastUsed ? ` · Last used ${key.lastUsed}` : ""}`}
          >
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                updateSettings((s) => ({
                  ...s,
                  apiKeys: s.apiKeys.filter((k) => k.id !== key.id),
                }))
              }
            >
              Revoke
            </Button>
          </SettingRow>
        ))}
      </SettingCard>

      <SettingCard title="Webhooks">
        <SettingsField label="Webhook URL">
          <Input
            value={settings.webhooks.url}
            onChange={(e) =>
              updateSettings((s) => ({
                ...s,
                webhooks: { ...s.webhooks, url: e.target.value },
              }))
            }
          />
        </SettingsField>
        <div className="mt-4">
          <SettingsField label="Webhook secret">
            <Input
              value={settings.webhooks.secret}
              onChange={(e) =>
                updateSettings((s) => ({
                  ...s,
                  webhooks: { ...s.webhooks, secret: e.target.value },
                }))
              }
            />
          </SettingsField>
        </div>
      </SettingCard>
    </div>
  )
}

export function AuditLogsSection({ settings }: SectionProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <SettingsSectionHeader
          title="Audit Logs"
          description="Track user actions across the platform."
        />
        <Button size="sm" variant="outline" onClick={() => toast.message("Exporting logs")}>
          Export logs
        </Button>
      </div>

      <SettingCard title="Recent activity">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Object</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>IP</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {settings.auditLogs.map((log) => (
              <TableRow key={log.id}>
                <TableCell className="font-medium">{log.user}</TableCell>
                <TableCell>{log.action}</TableCell>
                <TableCell>{log.object}</TableCell>
                <TableCell className="text-muted-foreground">{log.date}</TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">
                  {log.ip}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </SettingCard>
    </div>
  )
}

export function BillingSection() {
  return (
    <div className="space-y-6">
      <SettingsSectionHeader
        title="Billing"
        description="Manage your subscription and payment details."
      />

      <SettingCard title="Current plan">
        <SettingRow label="Plan" description="Professional — billed annually">
          <Badge variant="outline">Active</Badge>
        </SettingRow>
        <SettingRow label="Seats" description="4 of 10 seats used">
          <Button size="sm" variant="outline">
            Manage seats
          </Button>
        </SettingRow>
        <SettingRow label="Next billing date" description="1 August 2026">
          <Button size="sm" variant="outline">
            <CreditCardIcon data-icon="inline-start" />
            Update payment
          </Button>
        </SettingRow>
      </SettingCard>

      <DangerZoneCard
        title="Cancel subscription"
        description="Your workspace will lose access at the end of the billing period."
        action={
          <Button size="sm" variant="destructive">
            Cancel subscription
          </Button>
        }
      />
    </div>
  )
}

export function SettingsSectionContent({
  section,
  settings,
  updateSettings,
}: {
  section: SettingsSectionId
  settings: SettingsState
  updateSettings: React.Dispatch<React.SetStateAction<SettingsState>>
}) {
  switch (section) {
    case "profile":
      return <ProfileSection settings={settings} updateSettings={updateSettings} />
    case "workspace":
      return <WorkspaceSection settings={settings} updateSettings={updateSettings} />
    case "users":
      return <UsersSection settings={settings} updateSettings={updateSettings} />
    case "pipeline":
      return <PipelineSection settings={settings} updateSettings={updateSettings} />
    case "tasks":
      return <TasksSection settings={settings} updateSettings={updateSettings} />
    case "notifications":
      return (
        <NotificationsSection settings={settings} updateSettings={updateSettings} />
      )
    case "integrations":
      return (
        <IntegrationsSection settings={settings} updateSettings={updateSettings} />
      )
    case "email-templates":
      return <EmailTemplatesSection settings={settings} updateSettings={updateSettings} />
    case "custom-fields":
      return <CustomFieldsSection settings={settings} updateSettings={updateSettings} />
    case "tags":
      return <TagsSection settings={settings} updateSettings={updateSettings} />
    case "security":
      return <SecuritySection settings={settings} updateSettings={updateSettings} />
    case "api-keys":
      return <ApiKeysSection settings={settings} updateSettings={updateSettings} />
    case "audit-logs":
      return <AuditLogsSection settings={settings} updateSettings={updateSettings} />
    case "billing":
      return <BillingSection />
    default:
      return null
  }
}
