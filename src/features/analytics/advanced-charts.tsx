"use client"

import { SimpleGrid, Stack } from "@chakra-ui/react"
import type { ScopeParams } from "@/features/filters/scope"
import { CohortChart } from "./cohort-chart"
import { FunnelChart } from "./funnel-chart"
import { MrrMovementChart } from "./mrr-movement-chart"
import { RevenueByPlanChart } from "./revenue-by-plan-chart"
import { useCharts } from "./use-charts"

export function AdvancedCharts({ scope }: { scope: ScopeParams }) {
  const query = useCharts(scope)
  const error = query.isError
    ? query.error instanceof Error
      ? query.error.message
      : "Could not load this view. Try again."
    : undefined
  const retry = () => {
    void query.refetch()
  }

  return (
    <Stack gap="4">
      <CohortChart rows={query.data?.cohorts} loading={query.isPending} error={error} onRetry={retry} />
      <SimpleGrid columns={{ base: 1, xl: 2 }} gap="4">
        <MrrMovementChart
          movement={query.data?.mrrMovement}
          loading={query.isPending}
          error={error}
          onRetry={retry}
        />
        <RevenueByPlanChart
          points={query.data?.revenueByPlan}
          loading={query.isPending}
          error={error}
          onRetry={retry}
        />
        <FunnelChart funnel={query.data?.funnel} loading={query.isPending} error={error} onRetry={retry} />
      </SimpleGrid>
    </Stack>
  )
}
