"use client"

import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import type { ChartsResponse } from "@/server/api/types"
import { formatCents } from "@/features/overview/format"
import { ChartCard } from "./chart-card"
import { seriesIsEmpty } from "./chart-format"
import { useChartTheme } from "./chart-theme"

export function MrrMovementChart({
  movement,
  loading,
  error,
  onRetry,
}: {
  movement: ChartsResponse["mrrMovement"] | undefined
  loading: boolean
  error?: string
  onRetry: () => void
}) {
  const theme = useChartTheme()
  const data = movement
    ? [
        { label: "New", cents: movement.newCents },
        { label: "Expansion", cents: movement.expansionCents },
        { label: "Reactivation", cents: movement.reactivationCents },
        { label: "Contraction", cents: -movement.contractionCents },
        { label: "Churned", cents: -movement.churnedCents },
      ]
    : []

  return (
    <ChartCard
      title="MRR movement"
      description="New, expansion, and reactivation add monthly revenue. Contraction and churn remove it."
      loading={loading}
      error={error}
      empty={
        !loading && !error && seriesIsEmpty(data.map((point) => Math.abs(point.cents)))
          ? "No subscription changes in this range."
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
          <Bar dataKey="cents" name="MRR" radius={[4, 4, 0, 0]}>
            {data.map((point) => (
              <Cell key={point.label} fill={point.cents < 0 ? theme.scale : theme.brand} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
