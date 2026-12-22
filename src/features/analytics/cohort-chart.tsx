"use client"

import { Table, Text } from "@chakra-ui/react"
import type { ChartsResponse } from "@/server/api/types"
import { formatRatio } from "@/features/overview/format"
import { useColorMode } from "@/theme/color-mode"
import { ChartCard } from "./chart-card"
import { cohortColumnCount, cohortMonthLabel, formatBucketLabel } from "./chart-format"

export function CohortChart({
  rows,
  loading,
  error,
  onRetry,
}: {
  rows: ChartsResponse["cohorts"] | undefined
  loading: boolean
  error?: string
  onRetry: () => void
}) {
  const { colorMode } = useColorMode()
  const cohorts = rows ?? []
  const columns = cohortColumnCount(cohorts)

  return (
    <ChartCard
      title="Retention cohorts"
      description="Each row is a month when customers first subscribed. Each column is the share still active later. This stays monthly."
      loading={loading}
      error={error}
      empty={!loading && !error && cohorts.length === 0 ? "No customers started a subscription in this range." : undefined}
      onRetry={onRetry}
    >
      <Table.ScrollArea>
        <Table.Root size="sm">
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader>Cohort</Table.ColumnHeader>
              {Array.from({ length: columns }, (_, index) => (
                <Table.ColumnHeader key={index}>{cohortMonthLabel(index)}</Table.ColumnHeader>
              ))}
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {cohorts.map((row) => (
              <Table.Row key={row.month}>
                <Table.Cell>{formatBucketLabel(row.month, "month")}</Table.Cell>
                {Array.from({ length: columns }, (_, index) => {
                  const ratio = row.retention[index]
                  return (
                    <Table.Cell
                      key={index}
                      bg={ratio === undefined ? undefined : cellBackground(ratio, colorMode === "dark")}
                    >
                      {ratio === undefined ? (
                        <Text color="fg.muted">—</Text>
                      ) : (
                        formatRatio(ratio)
                      )}
                    </Table.Cell>
                  )
                })}
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </Table.ScrollArea>
    </ChartCard>
  )
}

function cellBackground(ratio: number, dark: boolean) {
  const alpha = 0.12 + ratio * 0.55
  return dark ? `rgba(93, 147, 191, ${alpha})` : `rgba(44, 93, 134, ${alpha})`
}
