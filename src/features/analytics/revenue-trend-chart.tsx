"use client"

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import type { ChartsResponse } from "@/server/api/types"
import type { MetricPeriod } from "@/server/metrics/types"
import { formatCents } from "@/features/overview/format"
import { formatBucketLabel, seriesIsEmpty } from "./chart-format"
import { ChartCard } from "./chart-card"
import { useChartTheme } from "./chart-theme"

export function RevenueTrendChart({
  points,
  period,
  loading,
  error,
  onRetry,
}: {
  points: ChartsResponse["revenueTrend"] | undefined
  period: MetricPeriod
  loading: boolean
  error?: string
  onRetry: () => void
}) {
  const theme = useChartTheme()
  const data = (points ?? []).map((point) => ({
    label: formatBucketLabel(point.start, period),
    netCents: point.netCents,
  }))

  return (
    <ChartCard
      title="Revenue trend"
      description="Collected money in each period. Successful charges minus refunds."
      loading={loading}
      error={error}
      empty={!loading && !error && seriesIsEmpty(data.map((point) => point.netCents))
        ? "No collected revenue in this range."
        : undefined}
      onRetry={onRetry}
    >
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data}>
          <CartesianGrid stroke={theme.grid} vertical={false} />
          <XAxis dataKey="label" stroke={theme.text} tick={{ fill: theme.text, fontSize: 12 }} minTickGap={24} />
          <YAxis
            stroke={theme.text}
            tick={{ fill: theme.text, fontSize: 12 }}
            tickFormatter={(value: number) => formatCents(value)}
            width={72}
          />
          <Tooltip formatter={(value) => formatCents(Number(value))} />
          <Line type="monotone" dataKey="netCents" name="Collected" stroke={theme.brand} strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
