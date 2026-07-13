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
import type { Opportunity } from "@/lib/types/opportunity"
import {
  DollarSignIcon,
  HandshakeIcon,
  TargetIcon,
  TrendingUpIcon,
  TrophyIcon,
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
    <Card className="@container/card h-full transition-all duration-300 hover:shadow-md">
      <CardHeader>
        <CardDescription className="flex items-center gap-2">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-background ring-1 ring-foreground/10">
            {icon}
          </span>
          <span className="min-w-0 leading-snug">{label}</span>
        </CardDescription>
        <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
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
    label: "Total Pipeline",
    value: "$1.2B",
    trend: "42 deals",
    trendLabel: "Active opportunities",
    description: "Combined deal value in pipeline",
    icon: <HandshakeIcon className="size-3.5 text-muted-foreground" />,
  },
  {
    label: "Forecast Value",
    value: "$420M",
    trend: "18 deals",
    trendLabel: "Forecast stage and above",
    description: "Weighted pipeline forecast",
    icon: <TargetIcon className="size-3.5 text-muted-foreground" />,
  },
  {
    label: "Expected Fees",
    value: "$8.4M",
    trend: "+12%",
    trendLabel: "Fee revenue potential",
    description: "Total expected fees this quarter",
    icon: <DollarSignIcon className="size-3.5 text-muted-foreground" />,
  },
  {
    label: "Avg Probability",
    value: "64%",
    trend: "Weighted",
    trendLabel: "Across open deals",
    description: "Average close probability",
    icon: <TrendingUpIcon className="size-3.5 text-muted-foreground" />,
  },
  {
    label: "Won This Quarter",
    value: "7",
    trend: "$180M",
    trendLabel: "Mandates signed",
    description: "Closed won opportunities",
    icon: <TrophyIcon className="size-3.5 text-muted-foreground" />,
  },
]

export function OpportunitiesStats({
  opportunities: _opportunities,
}: {
  opportunities: Opportunity[]
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs dark:*:data-[slot=card]:bg-card">
      {statCards.map((card) => (
        <StatCard key={card.label} {...card} />
      ))}
    </div>
  )
}
