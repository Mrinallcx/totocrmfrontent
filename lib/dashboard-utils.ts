import type {
  DailyMetric,
  DashboardKPI,
  DashboardPeriod,
  DateRange,
} from "@/lib/types/dashboard"

const DAY_MS = 24 * 60 * 60 * 1000

function toDateString(date: Date) {
  return date.toISOString().slice(0, 10)
}

function parseDate(value: string) {
  return new Date(`${value}T00:00:00`)
}

function addDays(date: Date, days: number) {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

function formatCurrency(value: number) {
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(1)}M`
  }
  if (value >= 1_000) {
    return `$${Math.round(value / 1_000)}K`
  }
  return `$${value}`
}

function formatNumber(value: number) {
  return value.toLocaleString("en-US")
}

function periodLabel(period: DashboardPeriod) {
  switch (period) {
    case "week":
      return "Last 7 days"
    case "month":
      return "Last 30 days"
    case "quarter":
      return "Last 90 days"
    case "year":
      return "Last 12 months"
    case "custom":
      return "Custom range"
  }
}

export function getDefaultDateRange(period: DashboardPeriod = "month"): DateRange {
  const end = new Date()
  end.setHours(0, 0, 0, 0)

  let days = 30
  if (period === "week") days = 7
  if (period === "quarter") days = 90
  if (period === "year") days = 365

  const start = addDays(end, -(days - 1))

  return {
    period,
    start: toDateString(start),
    end: toDateString(end),
    label: periodLabel(period),
  }
}

export function buildCustomDateRange(start: string, end: string): DateRange {
  const startDate = parseDate(start)
  const endDate = parseDate(end)
  const safeStart = startDate <= endDate ? start : end
  const safeEnd = startDate <= endDate ? end : start

  return {
    period: "custom",
    start: safeStart,
    end: safeEnd,
    label: `${safeStart} to ${safeEnd}`,
  }
}

export function getPreviousRange(range: DateRange): DateRange {
  const start = parseDate(range.start)
  const end = parseDate(range.end)
  const lengthDays =
    Math.round((end.getTime() - start.getTime()) / DAY_MS) + 1
  const previousEnd = addDays(start, -1)
  const previousStart = addDays(previousEnd, -(lengthDays - 1))

  return {
    period: range.period,
    start: toDateString(previousStart),
    end: toDateString(previousEnd),
    label: `Previous ${lengthDays} days`,
  }
}

export function filterDailyMetrics(
  metrics: DailyMetric[],
  range: DateRange
): DailyMetric[] {
  const start = parseDate(range.start).getTime()
  const end = parseDate(range.end).getTime()

  return metrics.filter((item) => {
    const time = parseDate(item.date).getTime()
    return time >= start && time <= end
  })
}

function sumMetric(
  metrics: DailyMetric[],
  key: keyof Pick<
    DailyMetric,
    "activities" | "meetings" | "newContacts" | "newOpportunities" | "forecastFee"
  >
) {
  return metrics.reduce((total, item) => total + item[key], 0)
}

function percentChange(current: number, previous: number) {
  if (previous === 0) {
    return current > 0 ? 100 : 0
  }
  return Math.round(((current - previous) / previous) * 100)
}

export function getKPIsForRange(
  metrics: DailyMetric[],
  range: DateRange
): DashboardKPI[] {
  const current = filterDailyMetrics(metrics, range)
  const previous = filterDailyMetrics(metrics, getPreviousRange(range))

  const contacts = sumMetric(current, "newContacts")
  const prevContacts = sumMetric(previous, "newContacts")
  const organizations = Math.round(contacts * 0.84)
  const prevOrganizations = Math.round(prevContacts * 0.84)
  const opportunities = sumMetric(current, "newOpportunities")
  const prevOpportunities = sumMetric(previous, "newOpportunities")
  const followUps = Math.max(4, Math.round(contacts * 0.12))
  const prevFollowUps = Math.max(4, Math.round(prevContacts * 0.12))
  const meetings = sumMetric(current, "meetings")
  const prevMeetings = sumMetric(previous, "meetings")
  const forecastFee = sumMetric(current, "forecastFee")
  const prevForecastFee = sumMetric(previous, "forecastFee")

  const changeLabel =
    range.period === "week"
      ? "vs prior week"
      : range.period === "month"
        ? "vs prior month"
        : range.period === "quarter"
          ? "vs prior quarter"
          : range.period === "year"
            ? "vs prior year"
            : "vs prior period"

  return [
    {
      id: "contacts",
      label: "Contacts",
      value: formatNumber(5595 + contacts),
      change: percentChange(contacts, prevContacts),
      changeLabel,
    },
    {
      id: "organizations",
      label: "Organizations",
      value: formatNumber(4696 + organizations),
      change: percentChange(organizations, prevOrganizations),
      changeLabel,
    },
    {
      id: "opportunities",
      label: "Open Opportunities",
      value: formatNumber(86 + opportunities),
      change: percentChange(opportunities, prevOpportunities),
      changeLabel,
    },
    {
      id: "follow-ups",
      label: "Follow-ups",
      value: formatNumber(followUps),
      change: percentChange(followUps, prevFollowUps),
      changeLabel,
    },
    {
      id: "meetings",
      label: "Meetings",
      value: formatNumber(meetings),
      change: percentChange(meetings, prevMeetings),
      changeLabel,
    },
    {
      id: "forecast-fee",
      label: "Forecast Fee",
      value: formatCurrency(forecastFee),
      change: percentChange(forecastFee, prevForecastFee),
      changeLabel,
    },
  ]
}

export function formatRangeHeading(range: DateRange) {
  if (range.period === "custom") {
    return `${range.start} — ${range.end}`
  }
  return range.label
}
