"use client"

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import type { ChartsResponse } from "@/server/api/types"
import { planLabel, seriesIsEmpty } from "./chart-format"
import { ChartCard } from "./chart-card"
import { useChartTheme } from "./chart-theme"

export function SubscriptionDistributionChart({
  points,
  loading,
  error,
  onRetry,
}: {
  points: ChartsResponse["subscriptionDistribution"] | undefined
  loading: boolean
  error?: string
  onRetry: () => void
}) {
  const theme = useChartTheme()
  const data = (points ?? []).map((point) => ({
    label: planLabel(point.plan),
    subscriptions: point.subscriptions,
  }))

  return (
    <ChartCard
      title="Subscription distribution"
      description="Active subscriptions at the end of the range, split by plan."
      loading={loading}
      error={error}
      empty={
        !loading && !error && seriesIsEmpty(data.map((point) => point.subscriptions))
          ? "No active subscriptions at the end of this range."
          : undefined
      }
      onRetry={onRetry}
    >
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <CartesianGrid stroke={theme.grid} vertical={false} />
          <XAxis dataKey="label" stroke={theme.text} tick={{ fill: theme.text, fontSize: 12 }} />
          <YAxis stroke={theme.text} tick={{ fill: theme.text, fontSize: 12 }} allowDecimals={false} width={40} />
          <Tooltip />
          <Bar dataKey="subscriptions" name="Subscriptions" fill={theme.brand} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
