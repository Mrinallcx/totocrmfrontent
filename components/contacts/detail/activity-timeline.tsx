import { Badge } from "@/components/ui/badge"
import type { ContactActivity } from "@/lib/types/contact-detail"
import { cn } from "@/lib/utils"
import {
  CalendarIcon,
  FileIcon,
  MailIcon,
  MessageCircleIcon,
  PhoneIcon,
  SparklesIcon,
  StickyNoteIcon,
  VideoIcon,
} from "lucide-react"

const activityConfig: Record<
  ContactActivity["type"],
  {
    label: string
    icon: React.ReactNode
    dot: string
    badge: string
  }
> = {
  email: {
    label: "Email",
    icon: <MailIcon className="size-3.5" />,
    dot: "bg-sky-100 text-sky-700 ring-sky-200",
    badge: "border-sky-200 bg-sky-50 text-sky-700",
  },
  meeting: {
    label: "Meeting",
    icon: <VideoIcon className="size-3.5" />,
    dot: "bg-violet-100 text-violet-700 ring-violet-200",
    badge: "border-violet-200 bg-violet-50 text-violet-700",
  },
  call: {
    label: "Call",
    icon: <PhoneIcon className="size-3.5" />,
    dot: "bg-emerald-100 text-emerald-700 ring-emerald-200",
    badge: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
  telegram: {
    label: "Telegram",
    icon: <MessageCircleIcon className="size-3.5" />,
    dot: "bg-blue-100 text-blue-700 ring-blue-200",
    badge: "border-blue-200 bg-blue-50 text-blue-700",
  },
  note: {
    label: "Note",
    icon: <StickyNoteIcon className="size-3.5" />,
    dot: "bg-amber-100 text-amber-700 ring-amber-200",
    badge: "border-amber-200 bg-amber-50 text-amber-700",
  },
  opportunity: {
    label: "Opportunity",
    icon: <SparklesIcon className="size-3.5" />,
    dot: "bg-rose-100 text-rose-700 ring-rose-200",
    badge: "border-rose-200 bg-rose-50 text-rose-700",
  },
  document: {
    label: "Document",
    icon: <FileIcon className="size-3.5" />,
    dot: "bg-slate-100 text-slate-700 ring-slate-200",
    badge: "border-slate-200 bg-slate-50 text-slate-700",
  },
  calendar: {
    label: "Calendar",
    icon: <CalendarIcon className="size-3.5" />,
    dot: "bg-orange-100 text-orange-700 ring-orange-200",
    badge: "border-orange-200 bg-orange-50 text-orange-700",
  },
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

export function ActivityTimeline({
  activities,
}: {
  activities: ContactActivity[]
}) {
  if (!activities.length) {
    return (
      <p className="py-6 text-center text-sm text-muted-foreground">
        No activity yet.
      </p>
    )
  }

  return (
    <div className="relative pl-1">
      <div
        aria-hidden
        className="absolute top-4 bottom-4 left-[15px] w-px bg-border"
      />

      <ul className="space-y-3">
        {activities.map((activity) => {
          const config = activityConfig[activity.type]

          return (
            <li key={activity.id} className="relative flex gap-3">
              <div
                className={cn(
                  "relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full ring-1",
                  config.dot
                )}
              >
                {config.icon}
              </div>

              <div className="min-w-0 flex-1 rounded-lg border bg-card px-3 py-2.5">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <Badge
                    variant="outline"
                    className={cn("font-normal", config.badge)}
                  >
                    {config.label}
                  </Badge>
                  <time className="text-xs text-muted-foreground">
                    {activity.date} · {activity.time}
                  </time>
                </div>

                <p className="mt-2 text-sm leading-snug">{activity.summary}</p>

                <div className="mt-2 flex items-center gap-2">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-medium text-muted-foreground">
                    {getInitials(activity.user)}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {activity.user}
                  </span>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
