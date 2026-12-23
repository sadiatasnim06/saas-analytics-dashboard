"use client"

import { Button, Heading, Stack, Text } from "@chakra-ui/react"
import { FilterBar } from "@/features/filters/filter-bar"
import { defaultScope, type ScopeParams } from "@/features/filters/scope"
import { CustomerControls } from "./customer-controls"
import { CustomersTable } from "./customers-table"
import { defaultCustomerTable, type CustomerTableQuery } from "./query"
import { useCustomerList } from "./use-customer-list"

export function CustomersScreen() {
  const { read, write, query } = useCustomerList()
  const error = query.isError
    ? query.error instanceof Error
      ? query.error.message
      : "Could not load this view. Try again."
    : undefined

  function setScope(scope: ScopeParams) {
    write(scope, { ...read.table, page: 1 })
  }

  function setTable(table: CustomerTableQuery) {
    write(read.scope, table)
  }

  return (
    <Stack gap="6">
      <Stack gap="1">
        <Heading size="lg">Customers</Heading>
        <Text color="fg.muted">
          Search, sort, and page the customer list. At-risk uses the selected range and plan.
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
            onClick={() => write(defaultScope(), defaultCustomerTable())}
          >
            Reset customer filters
          </Button>
        </Stack>
      )}
      {read.ok ? (
        <>
          <CustomerControls key={read.table.search} table={read.table} onChange={setTable} />
          <CustomersTable
            scope={read.scope}
            tableQuery={read.table}
            customers={query.data?.customers}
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
