"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  buildCustomDateRange,
  getDefaultDateRange,
} from "@/lib/dashboard-utils"
import type { DashboardPeriod, DateRange } from "@/lib/types/dashboard"

type DashboardTimeFilterProps = {
  range: DateRange
  onRangeChange: (range: DateRange) => void
}

export function DashboardTimeFilter({
  range,
  onRangeChange,
}: DashboardTimeFilterProps) {
  const [customStart, setCustomStart] = React.useState(range.start)
  const [customEnd, setCustomEnd] = React.useState(range.end)

  function handlePeriodChange(period: DashboardPeriod) {
    if (period === "custom") {
      onRangeChange(buildCustomDateRange(customStart, customEnd))
      return
    }
    onRangeChange(getDefaultDateRange(period))
  }

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <Tabs
        value={range.period}
        onValueChange={(value) => handlePeriodChange(value as DashboardPeriod)}
      >
        <TabsList className="h-8">
          <TabsTrigger value="week" className="px-2.5 text-xs">
            Week
          </TabsTrigger>
          <TabsTrigger value="month" className="px-2.5 text-xs">
            Month
          </TabsTrigger>
          <TabsTrigger value="quarter" className="px-2.5 text-xs">
            Quarter
          </TabsTrigger>
          <TabsTrigger value="year" className="px-2.5 text-xs">
            Year
          </TabsTrigger>
          <TabsTrigger value="custom" className="px-2.5 text-xs">
            Custom
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {range.period === "custom" ? (
        <div className="flex items-center gap-2">
          <Input
            type="date"
            value={customStart}
            onChange={(event) => setCustomStart(event.target.value)}
            className="h-8 w-[140px] text-xs"
            aria-label="Start date"
          />
          <Input
            type="date"
            value={customEnd}
            onChange={(event) => setCustomEnd(event.target.value)}
            className="h-8 w-[140px] text-xs"
            aria-label="End date"
          />
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="h-8"
            onClick={() => onRangeChange(buildCustomDateRange(customStart, customEnd))}
          >
            Apply
          </Button>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">{range.label}</p>
      )}
    </div>
  )
}
