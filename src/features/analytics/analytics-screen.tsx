"use client"

import { Heading, Stack, Text } from "@chakra-ui/react"
import { FilterBar } from "@/features/filters/filter-bar"
import { useMetricScope } from "@/features/filters/use-metric-scope"
import { AdvancedCharts } from "./advanced-charts"
import { CoreCharts } from "./core-charts"

export function AnalyticsScreen() {
  const { scope, setScope } = useMetricScope()

  return (
    <Stack gap="6">
      <Stack gap="1">
        <Heading size="lg">Analytics</Heading>
        <Text color="fg.muted">
          Revenue, growth, retention, and acquisition for the selected range and plan.
        </Text>
      </Stack>
      <FilterBar
        scope={scope.value}
        error={scope.ok ? undefined : scope.error}
        onChange={setScope}
      />
      {scope.ok ? (
        <>
          <CoreCharts scope={scope.value} />
          <AdvancedCharts scope={scope.value} />
        </>
      ) : null}
    </Stack>
  )
}
