import { TrendingDownIcon, TrendingUpIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { DashboardKPI } from "@/lib/types/dashboard"

type DashboardKPIsProps = {
  kpis: DashboardKPI[]
}

export function DashboardKPIs({ kpis }: DashboardKPIsProps) {
  return (
    <div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-6">
      {kpis.map((kpi) => {
        const isUp = kpi.change >= 0

        return (
          <Card key={kpi.id} className="py-0">
            <CardHeader className="gap-1 px-3 py-3">
              <p className="text-xs text-muted-foreground">{kpi.label}</p>
              <CardTitle className="text-xl font-semibold tabular-nums">
                {kpi.value}
              </CardTitle>
              <Badge variant="outline" className="h-5 w-fit px-1.5 text-[10px] font-normal">
                {isUp ? (
                  <TrendingUpIcon className="size-2.5" />
                ) : (
                  <TrendingDownIcon className="size-2.5" />
                )}
                {isUp ? "+" : ""}
                {kpi.change}%
              </Badge>
            </CardHeader>
          </Card>
        )
      })}
    </div>
  )
}
