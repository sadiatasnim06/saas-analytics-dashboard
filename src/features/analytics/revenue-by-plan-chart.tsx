"use client"

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import type { ChartsResponse } from "@/server/api/types"
import { formatCents } from "@/features/overview/format"
import { ChartCard } from "./chart-card"
import { planLabel, seriesIsEmpty } from "./chart-format"
import { useChartTheme } from "./chart-theme"

export function RevenueByPlanChart({
  points,
  loading,
  error,
  onRetry,
}: {
  points: ChartsResponse["revenueByPlan"] | undefined
  loading: boolean
  error?: string
  onRetry: () => void
}) {
  const theme = useChartTheme()
  const data = (points ?? []).map((point) => ({
    label: planLabel(point.plan),
    netCents: point.netCents,
  }))

  return (
    <ChartCard
      title="Revenue by plan"
      description="Collected money for the whole range, grouped by the plan at payment time."
      loading={loading}
      error={error}
      empty={
        !loading && !error && seriesIsEmpty(data.map((point) => point.netCents))
          ? "No collected revenue in this range."
          : undefined
      }
      onRetry={onRetry}
    >
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <CartesianGrid stroke={theme.grid} vertical={false} />
          <XAxis dataKey="label" stroke={theme.text} tick={{ fill: theme.text, fontSize: 12 }} />
          <YAxis
            stroke={theme.text}
            tick={{ fill: theme.text, fontSize: 12 }}
            tickFormatter={(value: number) => formatCents(value)}
            width={72}
          />
          <Tooltip formatter={(value) => formatCents(Number(value))} />
          <Bar dataKey="netCents" name="Collected" fill={theme.brand} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
