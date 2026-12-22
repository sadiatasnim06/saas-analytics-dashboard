"use client"

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import type { ChartsResponse } from "@/server/api/types"
import { ChartCard } from "./chart-card"
import { useChartTheme } from "./chart-theme"

export function FunnelChart({
  funnel,
  loading,
  error,
  onRetry,
}: {
  funnel: ChartsResponse["funnel"] | undefined
  loading: boolean
  error?: string
  onRetry: () => void
}) {
  const theme = useChartTheme()
  const data = funnel
    ? [
        { label: "Signed up", customers: funnel.signedUp },
        { label: "Trial", customers: funnel.trial },
        { label: "Activated", customers: funnel.activated },
        { label: "Paying", customers: funnel.paying },
        { label: "Retained", customers: funnel.retained },
      ]
    : []

  return (
    <ChartCard
      title="Conversion funnel"
      description="Of people who signed up in the range: trial, activation, payment, and still active at the end."
      loading={loading}
      error={error}
      empty={!loading && !error && (!funnel || funnel.signedUp === 0) ? "No signups in this range." : undefined}
      onRetry={onRetry}
    >
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <CartesianGrid stroke={theme.grid} vertical={false} />
          <XAxis dataKey="label" stroke={theme.text} tick={{ fill: theme.text, fontSize: 12 }} />
          <YAxis stroke={theme.text} tick={{ fill: theme.text, fontSize: 12 }} allowDecimals={false} width={40} />
          <Tooltip />
          <Bar dataKey="customers" name="Customers" fill={theme.brandSoft} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
