import { Badge } from "@/components/ui/badge"
import type { OppActivity, OppActivityType } from "@/lib/types/opportunity-detail"
import { cn } from "@/lib/utils"
import {
  ArrowRightLeftIcon,
  CalendarIcon,
  CheckSquareIcon,
  FileIcon,
  MailIcon,
  MessageCircleIcon,
  PhoneIcon,
  SparklesIcon,
  StickyNoteIcon,
  VideoIcon,
} from "lucide-react"

const config: Record<OppActivityType, { label: string; icon: React.ReactNode; dot: string; badge: string }> = {
  email: { label: "Email", icon: <MailIcon className="size-3.5" />, dot: "bg-sky-100 text-sky-700 ring-sky-200", badge: "border-sky-200 bg-sky-50 text-sky-700" },
  meeting: { label: "Meeting", icon: <VideoIcon className="size-3.5" />, dot: "bg-violet-100 text-violet-700 ring-violet-200", badge: "border-violet-200 bg-violet-50 text-violet-700" },
  call: { label: "Call", icon: <PhoneIcon className="size-3.5" />, dot: "bg-emerald-100 text-emerald-700 ring-emerald-200", badge: "border-emerald-200 bg-emerald-50 text-emerald-700" },
  telegram: { label: "Telegram", icon: <MessageCircleIcon className="size-3.5" />, dot: "bg-blue-100 text-blue-700 ring-blue-200", badge: "border-blue-200 bg-blue-50 text-blue-700" },
  note: { label: "Note", icon: <StickyNoteIcon className="size-3.5" />, dot: "bg-amber-100 text-amber-700 ring-amber-200", badge: "border-amber-200 bg-amber-50 text-amber-700" },
  document: { label: "Document", icon: <FileIcon className="size-3.5" />, dot: "bg-slate-100 text-slate-700 ring-slate-200", badge: "border-slate-200 bg-slate-50 text-slate-700" },
  calendar: { label: "Calendar", icon: <CalendarIcon className="size-3.5" />, dot: "bg-orange-100 text-orange-700 ring-orange-200", badge: "border-orange-200 bg-orange-50 text-orange-700" },
  stage: { label: "Stage Changed", icon: <ArrowRightLeftIcon className="size-3.5" />, dot: "bg-indigo-100 text-indigo-700 ring-indigo-200", badge: "border-indigo-200 bg-indigo-50 text-indigo-700" },
  task: { label: "Task Completed", icon: <CheckSquareIcon className="size-3.5" />, dot: "bg-emerald-100 text-emerald-700 ring-emerald-200", badge: "border-emerald-200 bg-emerald-50 text-emerald-700" },
  update: { label: "Deal Updated", icon: <SparklesIcon className="size-3.5" />, dot: "bg-rose-100 text-rose-700 ring-rose-200", badge: "border-rose-200 bg-rose-50 text-rose-700" },
}

export function OpportunityActivityTimeline({ activities }: { activities: OppActivity[] }) {
  if (!activities.length) return <p className="py-6 text-center text-sm text-muted-foreground">No activity yet.</p>

  return (
    <div className="relative pl-1">
      <div aria-hidden className="absolute top-4 bottom-4 left-[15px] w-px bg-border" />
      <ul className="space-y-3">
        {activities.map((a) => {
          const c = config[a.type]
          return (
            <li key={a.id} className="relative flex gap-3">
              <div className={cn("relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full ring-1", c.dot)}>{c.icon}</div>
              <div className="min-w-0 flex-1 rounded-lg border bg-card px-3 py-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="outline" className={cn("font-normal", c.badge)}>{c.label}</Badge>
                  <time className="text-xs text-muted-foreground">{a.date} · {a.time}</time>
                </div>
                <p className="mt-2 text-sm leading-snug">{a.summary}</p>
                <p className="mt-2 text-xs text-muted-foreground">{a.user}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
