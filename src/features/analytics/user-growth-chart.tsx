"use client"

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import type { ChartsResponse } from "@/server/api/types"
import type { MetricPeriod } from "@/server/metrics/types"
import { formatBucketLabel, seriesIsEmpty } from "./chart-format"
import { ChartCard } from "./chart-card"
import { useChartTheme } from "./chart-theme"

export function UserGrowthChart({
  points,
  period,
  loading,
  error,
  onRetry,
}: {
  points: ChartsResponse["userGrowth"] | undefined
  period: MetricPeriod
  loading: boolean
  error?: string
  onRetry: () => void
}) {
  const theme = useChartTheme()
  const data = (points ?? []).map((point) => ({
    label: formatBucketLabel(point.start, period),
    newCustomers: point.newCustomers,
    activeCustomers: point.activeCustomers,
  }))
  const values = data.flatMap((point) => [point.newCustomers, point.activeCustomers])

  return (
    <ChartCard
      title="User growth"
      description="Signups in each period, and customers active at the end of that period."
      loading={loading}
      error={error}
      empty={!loading && !error && seriesIsEmpty(values) ? "No signups or active customers in this range." : undefined}
      onRetry={onRetry}
    >
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data}>
          <CartesianGrid stroke={theme.grid} vertical={false} />
          <XAxis dataKey="label" stroke={theme.text} tick={{ fill: theme.text, fontSize: 12 }} minTickGap={24} />
          <YAxis stroke={theme.text} tick={{ fill: theme.text, fontSize: 12 }} allowDecimals={false} width={40} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="newCustomers" name="Signups" stroke={theme.brandSoft} strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="activeCustomers" name="Active customers" stroke={theme.brand} strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
