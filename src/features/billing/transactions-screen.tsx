"use client"

import { Button, Heading, Stack, Text } from "@chakra-ui/react"
import { FilterBar } from "@/features/filters/filter-bar"
import { defaultScope, type ScopeParams } from "@/features/filters/scope"
import { TRANSACTION_STATUSES } from "@/server/api/types"
import { BillingControls } from "./billing-controls"
import { transactionStatusLabel } from "./labels"
import { defaultTransactionTable, type TransactionTableQuery } from "./query"
import { TransactionsTable } from "./transactions-table"
import { useTransactionList } from "./use-transaction-list"

export function TransactionsScreen() {
  const { read, write, query } = useTransactionList()
  const error = query.isError
    ? query.error instanceof Error
      ? query.error.message
      : "Could not load this view. Try again."
    : undefined

  function setScope(scope: ScopeParams) {
    write(scope, { ...read.table, page: 1 })
  }

  function setTable(table: TransactionTableQuery) {
    write(read.scope, table)
  }

  return (
    <Stack gap="6">
      <Stack gap="1">
        <Heading size="lg">Transactions</Heading>
        <Text color="fg.muted">
          Charges, failures, and refunds in the selected range. Status shows which rows the payment counts use.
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
            onClick={() => write(defaultScope(), defaultTransactionTable())}
          >
            Reset transaction filters
          </Button>
        </Stack>
      )}
      {read.ok ? (
        <>
          <BillingControls
            key={read.table.search}
            table={read.table}
            statuses={TRANSACTION_STATUSES}
            statusLabel={transactionStatusLabel}
            onChange={(next) => setTable({ ...read.table, ...next })}
          />
          <TransactionsTable
            scope={read.scope}
            tableQuery={read.table}
            transactions={query.data?.transactions}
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
