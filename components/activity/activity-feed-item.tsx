import type { PlatformActivity, PlatformActivityType } from "@/lib/types/activity"
import { cn } from "@/lib/utils"
import {
  ArrowRightLeftIcon,
  CalendarDaysIcon,
  CheckCircle2Icon,
  FileUpIcon,
  HandshakeIcon,
  ListTodoIcon,
  MailIcon,
  PhoneIcon,
  RefreshCwIcon,
  SparklesIcon,
  StickyNoteIcon,
  TrophyIcon,
  UserPlusIcon,
} from "lucide-react"

const activityIcons: Record<PlatformActivityType, React.ReactNode> = {
  email_sent: <MailIcon className="size-3.5" />,
  email_received: <MailIcon className="size-3.5" />,
  opportunity_created: <SparklesIcon className="size-3.5" />,
  opportunity_moved: <ArrowRightLeftIcon className="size-3.5" />,
  opportunity_updated: <HandshakeIcon className="size-3.5" />,
  meeting_scheduled: <CalendarDaysIcon className="size-3.5" />,
  meeting_completed: <CheckCircle2Icon className="size-3.5" />,
  task_created: <ListTodoIcon className="size-3.5" />,
  task_completed: <CheckCircle2Icon className="size-3.5" />,
  follow_up_created: <RefreshCwIcon className="size-3.5" />,
  document_uploaded: <FileUpIcon className="size-3.5" />,
  calendar_synced: <CalendarDaysIcon className="size-3.5" />,
  contact_created: <UserPlusIcon className="size-3.5" />,
  contact_updated: <UserPlusIcon className="size-3.5" />,
  organization_created: <HandshakeIcon className="size-3.5" />,
  note_added: <StickyNoteIcon className="size-3.5" />,
  call_logged: <PhoneIcon className="size-3.5" />,
  deal_closed: <TrophyIcon className="size-3.5" />,
  task_assigned: <ListTodoIcon className="size-3.5" />,
}

export function ActivityFeedItem({ activity }: { activity: PlatformActivity }) {
  return (
    <li>
      <div className="group flex items-start gap-3 rounded-lg px-1 py-2 transition-colors hover:bg-muted/40">
        <span
          className={cn(
            "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground"
          )}
        >
          {activityIcons[activity.type]}
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-sm leading-snug">{activity.summary}</p>
        </div>

        <time className="shrink-0 pt-0.5 text-xs text-muted-foreground">
          {activity.time}
        </time>
      </div>
    </li>
  )
}
