"use client"

import { SimpleGrid } from "@chakra-ui/react"
import type { ScopeParams } from "@/features/filters/scope"
import { AcquisitionChart } from "./acquisition-chart"
import { RevenueTrendChart } from "./revenue-trend-chart"
import { SubscriptionDistributionChart } from "./subscription-distribution-chart"
import { useCharts } from "./use-charts"
import { UserGrowthChart } from "./user-growth-chart"

export function CoreCharts({ scope }: { scope: ScopeParams }) {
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
    <SimpleGrid columns={{ base: 1, xl: 2 }} gap="4">
      <RevenueTrendChart
        points={query.data?.revenueTrend}
        period={scope.period}
        loading={query.isPending}
        error={error}
        onRetry={retry}
      />
      <UserGrowthChart
        points={query.data?.userGrowth}
        period={scope.period}
        loading={query.isPending}
        error={error}
        onRetry={retry}
      />
      <SubscriptionDistributionChart
        points={query.data?.subscriptionDistribution}
        loading={query.isPending}
        error={error}
        onRetry={retry}
      />
      <AcquisitionChart
        points={query.data?.acquisition}
        period={scope.period}
        loading={query.isPending}
        error={error}
        onRetry={retry}
      />
    </SimpleGrid>
  )
}
