"use client"

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { filterDailyMetrics } from "@/lib/dashboard-utils"
import type { DailyMetric, DateRange, PipelineStageCount } from "@/lib/types/dashboard"

const activityConfig = {
  activities: { label: "Activities", color: "var(--chart-1)" },
  meetings: { label: "Meetings", color: "var(--chart-2)" },
} satisfies ChartConfig

const forecastConfig = {
  forecastFee: { label: "Forecast fee", color: "var(--chart-3)" },
} satisfies ChartConfig

const pipelineConfig = {
  count: { label: "Deals", color: "var(--chart-4)" },
} satisfies ChartConfig

type DashboardChartsProps = {
  metrics: DailyMetric[]
  range: DateRange
  stages: PipelineStageCount[]
}

function formatDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })
}

function formatCurrency(value: number) {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1_000) return `$${Math.round(value / 1_000)}K`
  return `$${value}`
}

function sampleChartData(data: DailyMetric[], maxPoints: number) {
  if (data.length <= maxPoints) return data

  const step = Math.ceil(data.length / maxPoints)
  return data.filter((_, index) => index % step === 0)
}

export function DashboardCharts({
  metrics,
  range,
  stages,
}: DashboardChartsProps) {
  const filtered = filterDailyMetrics(metrics, range)
  const maxPoints = range.period === "week" ? 7 : range.period === "year" ? 12 : 14
  const chartData = sampleChartData(filtered, maxPoints)
  const stageData = stages.map((stage) => ({
    stage: stage.stage,
    count: stage.count,
  }))

  return (
    <div className="grid gap-3 lg:grid-cols-3">
      <Card className="py-0 lg:col-span-2">
        <CardHeader className="px-4 py-3">
          <CardTitle className="text-sm font-medium">Activity</CardTitle>
        </CardHeader>
        <CardContent className="px-2 pb-3 sm:px-4">
          <ChartContainer config={activityConfig} className="h-[160px] w-full">
            <BarChart data={chartData} margin={{ left: 0, right: 4, top: 4 }}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                minTickGap={24}
                tickFormatter={formatDate}
                fontSize={11}
              />
              <YAxis tickLine={false} axisLine={false} width={28} fontSize={11} />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar
                dataKey="activities"
                fill="var(--color-activities)"
                radius={[2, 2, 0, 0]}
                isAnimationActive={false}
              />
              <Bar
                dataKey="meetings"
                fill="var(--color-meetings)"
                radius={[2, 2, 0, 0]}
                isAnimationActive={false}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="py-0">
        <CardHeader className="px-4 py-3">
          <CardTitle className="text-sm font-medium">Pipeline</CardTitle>
        </CardHeader>
        <CardContent className="px-2 pb-3 sm:px-4">
          <ChartContainer config={pipelineConfig} className="h-[160px] w-full">
            <BarChart
              data={stageData}
              layout="vertical"
              margin={{ left: 4, right: 8, top: 4 }}
            >
              <CartesianGrid horizontal={false} />
              <XAxis type="number" tickLine={false} axisLine={false} fontSize={11} />
              <YAxis
                type="category"
                dataKey="stage"
                tickLine={false}
                axisLine={false}
                width={72}
                fontSize={10}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Bar
                dataKey="count"
                fill="var(--color-count)"
                radius={[0, 2, 2, 0]}
                isAnimationActive={false}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="py-0 lg:col-span-3">
        <CardHeader className="px-4 py-3">
          <CardTitle className="text-sm font-medium">Forecast fee</CardTitle>
        </CardHeader>
        <CardContent className="px-2 pb-3 sm:px-4">
          <ChartContainer config={forecastConfig} className="h-[140px] w-full">
            <LineChart data={chartData} margin={{ left: 0, right: 4, top: 4 }}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                minTickGap={32}
                tickFormatter={formatDate}
                fontSize={11}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={44}
                fontSize={11}
                tickFormatter={formatCurrency}
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    indicator="line"
                    formatter={(value) => formatCurrency(Number(value))}
                  />
                }
              />
              <Line
                type="monotone"
                dataKey="forecastFee"
                stroke="var(--color-forecastFee)"
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
