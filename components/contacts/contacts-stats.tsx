"use client"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Contact } from "@/lib/types/contact"
import {
  AlarmClockIcon,
  HandshakeIcon,
  PhoneCallIcon,
  TrendingDownIcon,
  TrendingUpIcon,
  UsersIcon,
} from "lucide-react"

type StatCardProps = {
  label: string
  value: string
  trend: string
  trendLabel: string
  description: string
  trendUp?: boolean
  icon: React.ReactNode
}

function StatCard({
  label,
  value,
  trend,
  trendLabel,
  description,
  trendUp = true,
  icon,
}: StatCardProps) {
  const TrendIcon = trendUp ? TrendingUpIcon : TrendingDownIcon

  return (
    <Card className="@container/card transition-all duration-300 hover:shadow-md">
      <CardHeader>
        <CardDescription className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-background ring-1 ring-foreground/10">
            {icon}
          </span>
          {label}
        </CardDescription>
        <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
          {value}
        </CardTitle>
        <CardAction>
          <Badge variant="outline" className="gap-1">
            <TrendIcon className="size-3" />
            {trend}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter className="flex-col items-start gap-1.5 text-sm">
        <div className="line-clamp-1 flex items-center gap-2 font-medium">
          {trendLabel}
          <TrendIcon className="size-4 shrink-0" />
        </div>
        <div className="text-muted-foreground">{description}</div>
      </CardFooter>
    </Card>
  )
}

export function ContactsStats({
  contacts: _contacts,
}: {
  contacts: Contact[]
}) {
  const totalContacts = 5595
  const needFollowUp = 136
  const overdue = 33
  const activeRelationships = 4120

  const followUpRate = Math.round((needFollowUp / totalContacts) * 100)
  const overdueRate = Math.round((overdue / totalContacts) * 100)
  const activeRate = Math.round((activeRelationships / totalContacts) * 100)

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs dark:*:data-[slot=card]:bg-card">
      <StatCard
        label="Total Contacts"
        value={totalContacts.toLocaleString()}
        trend="+8.2%"
        trendLabel="Network growing steadily"
        description="All institutional contacts in your CRM"
        icon={<UsersIcon className="size-3.5 text-muted-foreground" />}
      />
      <StatCard
        label="Need Follow-up"
        value={needFollowUp.toLocaleString()}
        trend={`${followUpRate}%`}
        trendLabel="Awaiting your next touchpoint"
        description="Contacts that need outreach or a scheduled check-in"
        trendUp={false}
        icon={<PhoneCallIcon className="size-3.5 text-muted-foreground" />}
      />
      <StatCard
        label="Overdue"
        value={overdue.toLocaleString()}
        trend={`${overdueRate}%`}
        trendLabel="Past due and needs attention"
        description="Follow-ups that have missed their expected date"
        trendUp={false}
        icon={<AlarmClockIcon className="size-3.5 text-muted-foreground" />}
      />
      <StatCard
        label="Active Relationships"
        value={activeRelationships.toLocaleString()}
        trend={`${activeRate}%`}
        trendLabel="Healthy engagement across portfolio"
        description="Contacts with strong scores and ongoing activity"
        icon={<HandshakeIcon className="size-3.5 text-muted-foreground" />}
      />
    </div>
  )
}
