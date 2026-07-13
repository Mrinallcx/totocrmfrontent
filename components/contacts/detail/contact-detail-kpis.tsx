import { Card, CardContent } from "@/components/ui/card"
import type { Contact } from "@/lib/types/contact"
import type { ContactDetailData } from "@/lib/types/contact-detail"
import {
  CalendarIcon,
  CheckSquareIcon,
  HandshakeIcon,
  TrendingUpIcon,
} from "lucide-react"

function KpiCard({
  label,
  value,
  icon,
}: {
  label: string
  value: string
  icon: React.ReactNode
}) {
  return (
    <Card size="sm" className="shadow-none">
      <CardContent className="flex items-start gap-3">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs leading-tight text-muted-foreground">{label}</p>
          <p className="mt-1 text-base leading-tight font-semibold tabular-nums">
            {value}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

export function ContactDetailKpis({
  contact,
  detail,
}: {
  contact: Contact
  detail: ContactDetailData
}) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <KpiCard
        label="Relationship Score"
        value={`${contact.relationshipScore}%`}
        icon={<TrendingUpIcon className="size-4 text-muted-foreground" />}
      />
      <KpiCard
        label="Last Interaction"
        value={contact.lastInteraction}
        icon={<CalendarIcon className="size-4 text-muted-foreground" />}
      />
      <KpiCard
        label="Open Opportunities"
        value={String(contact.openOpportunities)}
        icon={<HandshakeIcon className="size-4 text-muted-foreground" />}
      />
      <KpiCard
        label="Tasks Pending"
        value={String(detail.tasksPending)}
        icon={<CheckSquareIcon className="size-4 text-muted-foreground" />}
      />
    </div>
  )
}
