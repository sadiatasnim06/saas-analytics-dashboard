"use client"

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import type { ChartsResponse } from "@/server/api/types"
import type { MetricPeriod } from "@/server/metrics/types"
import { formatBucketLabel, seriesIsEmpty } from "./chart-format"
import { ChartCard } from "./chart-card"
import { useChartTheme } from "./chart-theme"

export function AcquisitionChart({
  points,
  period,
  loading,
  error,
  onRetry,
}: {
  points: ChartsResponse["acquisition"] | undefined
  period: MetricPeriod
  loading: boolean
  error?: string
  onRetry: () => void
}) {
  const theme = useChartTheme()
  const data = (points ?? []).map((point) => ({
    label: formatBucketLabel(point.start, period),
    customers: point.customers,
  }))

  return (
    <ChartCard
      title="Customer acquisition"
      description="Customers whose first subscription starts in each period."
      loading={loading}
      error={error}
      empty={
        !loading && !error && seriesIsEmpty(data.map((point) => point.customers))
          ? "No first subscriptions started in this range."
          : undefined
      }
      onRetry={onRetry}
    >
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <CartesianGrid stroke={theme.grid} vertical={false} />
          <XAxis dataKey="label" stroke={theme.text} tick={{ fill: theme.text, fontSize: 12 }} minTickGap={24} />
          <YAxis stroke={theme.text} tick={{ fill: theme.text, fontSize: 12 }} allowDecimals={false} width={40} />
          <Tooltip />
          <Bar dataKey="customers" name="Customers" fill={theme.brandSoft} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
