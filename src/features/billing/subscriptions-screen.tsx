"use client"

import { Button, Heading, Stack, Text } from "@chakra-ui/react"
import { FilterBar } from "@/features/filters/filter-bar"
import { defaultScope, type ScopeParams } from "@/features/filters/scope"
import { SUBSCRIPTION_STATUSES } from "@/server/api/types"
import { BillingControls } from "./billing-controls"
import { subscriptionStatusLabel } from "./labels"
import { defaultSubscriptionTable, type SubscriptionTableQuery } from "./query"
import { SubscriptionsTable } from "./subscriptions-table"
import { useSubscriptionList } from "./use-subscription-list"

export function SubscriptionsScreen() {
  const { read, write, query } = useSubscriptionList()
  const error = query.isError
    ? query.error instanceof Error
      ? query.error.message
      : "Could not load this view. Try again."
    : undefined

  function setScope(scope: ScopeParams) {
    write(scope, { ...read.table, page: 1 })
  }

  function setTable(table: SubscriptionTableQuery) {
    write(read.scope, table)
  }

  return (
    <Stack gap="6">
      <Stack gap="1">
        <Heading size="lg">Subscriptions</Heading>
        <Text color="fg.muted">
          Subscriptions that overlap the selected range. The renewal date is the current period end.
        </Text>
      </Stack>
      <FilterBar
        scope={read.scope}
        error={read.scopeOk ? undefined : read.error}
        onChange={setScope}
      />
      {read.ok || !read.scopeOk ? null : (
        <Stack gap="2">
          <Text role="alert" color="fg.error" fontSize="sm">
            {read.error}
          </Text>
          <Button
            size="sm"
            variant="outline"
            alignSelf="start"
            onClick={() => write(defaultScope(), defaultSubscriptionTable())}
          >
            Reset subscription filters
          </Button>
        </Stack>
      )}
      {read.ok ? (
        <>
          <BillingControls
            key={read.table.search}
            table={read.table}
            statuses={SUBSCRIPTION_STATUSES}
            statusLabel={subscriptionStatusLabel}
            onChange={(next) => setTable({ ...read.table, ...next })}
          />
          <SubscriptionsTable
            scope={read.scope}
            tableQuery={read.table}
            subscriptions={query.data?.subscriptions}
            total={query.data?.total ?? 0}
            loading={query.isPending}
            error={error}
            onRetry={() => {
              void query.refetch()
            }}
            onTableChange={setTable}
          />
        </>
      ) : null}
    </Stack>
  )
}
