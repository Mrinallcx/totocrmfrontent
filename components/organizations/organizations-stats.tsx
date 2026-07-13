"use client"

import { StatsCarousel, StatsCarouselItem } from "@/components/stats-carousel"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Organization } from "@/lib/types/organization"
import {
  AlarmClockIcon,
  Building2Icon,
  HandshakeIcon,
  SparklesIcon,
  TrendingUpIcon,
  UsersIcon,
} from "lucide-react"

type StatCardProps = {
  label: string
  value: string
  trend: string
  trendLabel: string
  description: string
  icon: React.ReactNode
}

function StatCard({
  label,
  value,
  trend,
  trendLabel,
  description,
  icon,
}: StatCardProps) {
  return (
    <Card className="h-full bg-linear-to-t from-primary/5 to-card shadow-xs transition-all duration-300 hover:shadow-md">
      <CardHeader>
        <CardDescription className="flex items-center gap-2">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-background ring-1 ring-foreground/10">
            {icon}
          </span>
          <span className="min-w-0 leading-snug">{label}</span>
        </CardDescription>
        <CardTitle className="text-2xl font-semibold tabular-nums">
          {value}
        </CardTitle>
        <CardAction>
          <Badge variant="outline" className="max-w-full gap-1">
            <TrendingUpIcon className="size-3 shrink-0" />
            <span className="truncate">{trend}</span>
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter className="flex-col items-start gap-1.5 text-sm">
        <div className="font-medium leading-snug">{trendLabel}</div>
        <div className="leading-snug text-muted-foreground">{description}</div>
      </CardFooter>
    </Card>
  )
}

const statCards: StatCardProps[] = [
  {
    label: "Total Organizations",
    value: "4,696",
    trend: "+6.4%",
    trendLabel: "Growing institutional network",
    description: "All companies and institutions in CRM",
    icon: <Building2Icon className="size-3.5 text-muted-foreground" />,
  },
  {
    label: "Active Organizations",
    value: "3,842",
    trend: "82%",
    trendLabel: "Engaged accounts",
    description: "Organizations with recent activity",
    icon: <SparklesIcon className="size-3.5 text-muted-foreground" />,
  },
  {
    label: "Open Opportunities",
    value: "312",
    trend: "Live deals",
    trendLabel: "Accounts with active pipeline",
    description: "Organizations with open opportunities",
    icon: <HandshakeIcon className="size-3.5 text-muted-foreground" />,
  },
  {
    label: "New This Month",
    value: "28",
    trend: "+12",
    trendLabel: "Fresh additions",
    description: "Organizations added this month",
    icon: <TrendingUpIcon className="size-3.5 text-muted-foreground" />,
  },
  {
    label: "Need Follow-up",
    value: "74",
    trend: "Action needed",
    trendLabel: "Awaiting next touchpoint",
    description: "Organizations requiring follow-up",
    icon: <AlarmClockIcon className="size-3.5 text-muted-foreground" />,
  },
  {
    label: "Total Contacts",
    value: "5,595",
    trend: "Across portfolio",
    trendLabel: "Linked people",
    description: "Contacts across all organizations",
    icon: <UsersIcon className="size-3.5 text-muted-foreground" />,
  },
]

export function OrganizationsStats({
  organizations: _organizations,
}: {
  organizations: Organization[]
}) {
  return (
    <StatsCarousel className="mt-3 md:mt-5">
      {statCards.map((card) => (
        <StatsCarouselItem key={card.label}>
          <StatCard {...card} />
        </StatsCarouselItem>
      ))}
    </StatsCarousel>
  )
}
