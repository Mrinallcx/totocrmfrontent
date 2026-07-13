import { StatsCarousel, StatsCarouselItem } from "@/components/stats-carousel"
import { Card, CardContent } from "@/components/ui/card"
import type { Organization } from "@/lib/types/organization"
import type { OrganizationDetailData } from "@/lib/types/organization-detail"
import {
  CalendarIcon,
  DollarSignIcon,
  HandshakeIcon,
  HeartPulseIcon,
  UsersIcon,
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
    <Card size="sm" className="h-full bg-linear-to-t from-primary/5 to-card shadow-xs shadow-none">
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

export function OrganizationDetailKpis({
  organization,
  detail,
}: {
  organization: Organization
  detail: OrganizationDetailData
}) {
  const cards = [
    {
      label: "Total Contacts",
      value: String(organization.contacts),
      icon: <UsersIcon className="size-4 text-muted-foreground" />,
    },
    {
      label: "Open Opportunities",
      value: String(organization.openOpportunities),
      icon: <HandshakeIcon className="size-4 text-muted-foreground" />,
    },
    {
      label: "Last Interaction",
      value: organization.lastInteraction,
      icon: <CalendarIcon className="size-4 text-muted-foreground" />,
    },
    {
      label: "Upcoming Meetings",
      value: String(detail.upcomingMeetingsCount),
      icon: <CalendarIcon className="size-4 text-muted-foreground" />,
    },
    {
      label: "Relationship Health",
      value: `${organization.relationshipScore}%`,
      icon: <HeartPulseIcon className="size-4 text-muted-foreground" />,
    },
    {
      label: "Expected Fees",
      value: detail.expectedFees,
      icon: <DollarSignIcon className="size-4 text-muted-foreground" />,
    },
  ]

  return (
    <StatsCarousel className="mt-1">
      {cards.map((card) => (
        <StatsCarouselItem key={card.label}>
          <KpiCard {...card} />
        </StatsCarouselItem>
      ))}
    </StatsCarousel>
  )
}
