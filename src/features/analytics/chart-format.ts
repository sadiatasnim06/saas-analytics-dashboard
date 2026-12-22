import type { MetricPeriod, Plan } from "@/server/metrics/types"

const monthLabel = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
})

const dayLabel = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
})

const PLAN_LABELS: Record<Plan, string> = {
  STARTER: "Starter",
  GROWTH: "Growth",
  SCALE: "Scale",
}

export function formatBucketLabel(iso: string, period: MetricPeriod) {
  const date = new Date(iso)
  return period === "month" ? monthLabel.format(date) : dayLabel.format(date)
}

export function planLabel(plan: Plan) {
  return PLAN_LABELS[plan]
}

export function seriesIsEmpty(values: number[]) {
  return values.length === 0 || values.every((value) => value === 0)
}

export function cohortColumnCount(rows: Array<{ retention: number[] }>) {
  return rows.reduce((longest, row) => Math.max(longest, row.retention.length), 0)
}

export function cohortMonthLabel(index: number) {
  return `Month ${index}`
}
