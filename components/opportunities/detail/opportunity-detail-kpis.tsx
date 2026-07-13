import { StatsCarousel, StatsCarouselItem } from "@/components/stats-carousel"
import { Card, CardContent } from "@/components/ui/card"
import type { Opportunity } from "@/lib/types/opportunity"
import {
  CalendarIcon,
  CheckSquareIcon,
  ClockIcon,
  DollarSignIcon,
  PercentIcon,
  TargetIcon,
} from "lucide-react"

function KpiCard({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <Card size="sm" className="h-full bg-linear-to-t from-primary/5 to-card shadow-xs shadow-none">
      <CardContent className="flex items-start gap-3">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">{icon}</div>
        <div className="min-w-0 flex-1">
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="mt-1 text-base font-semibold tabular-nums">{value}</p>
        </div>
      </CardContent>
    </Card>
  )
}

export function OpportunityDetailKpis({ opportunity }: { opportunity: Opportunity }) {
  const cards = [
    { label: "Deal Value", value: opportunity.dealSize, icon: <TargetIcon className="size-4 text-muted-foreground" /> },
    { label: "Expected Fee", value: opportunity.expectedFee, icon: <DollarSignIcon className="size-4 text-muted-foreground" /> },
    { label: "Probability", value: `${opportunity.probability}%`, icon: <PercentIcon className="size-4 text-muted-foreground" /> },
    { label: "Expected Close", value: opportunity.expectedClose, icon: <CalendarIcon className="size-4 text-muted-foreground" /> },
    { label: "Last Activity", value: opportunity.lastActivity, icon: <ClockIcon className="size-4 text-muted-foreground" /> },
    { label: "Open Tasks", value: String(opportunity.openTasks), icon: <CheckSquareIcon className="size-4 text-muted-foreground" /> },
  ]
  return (
    <StatsCarousel className="mt-1">
      {cards.map((c) => (
        <StatsCarouselItem key={c.label}><KpiCard {...c} /></StatsCarouselItem>
      ))}
    </StatsCarousel>
  )
}
