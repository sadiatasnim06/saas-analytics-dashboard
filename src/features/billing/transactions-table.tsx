"use client"

import { Button, Flex, Skeleton, Stack, Table, Text } from "@chakra-ui/react"
import {
  createColumnHelper,
  rowPaginationFeature,
  rowSortingFeature,
  tableFeatures,
  useTable,
  type PaginationState,
  type SortingState,
} from "@tanstack/react-table"
import Link from "next/link"
import { customerProfileHref } from "@/features/customers/query"
import type { ScopeParams } from "@/features/filters/scope"
import { formatCents } from "@/features/overview/format"
import type { TransactionListItem, TransactionSort } from "@/server/api/types"
import { formatDay, planLabel, transactionStatusLabel } from "./labels"
import type { TransactionTableQuery } from "./query"

const features = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
})

const helper = createColumnHelper<typeof features, TransactionListItem>()
const emptyTransactions: TransactionListItem[] = []
const SORTABLE: TransactionSort[] = ["customer", "amountCents", "status", "occurredAt"]

export function TransactionsTable({
  scope,
  tableQuery,
  transactions,
  total,
  loading,
  error,
  onRetry,
  onTableChange,
}: {
  scope: ScopeParams
  tableQuery: TransactionTableQuery
  transactions: TransactionListItem[] | undefined
  total: number
  loading: boolean
  error?: string
  onRetry: () => void
  onTableChange: (table: TransactionTableQuery) => void
}) {
  const sorting: SortingState = [
    { id: tableQuery.sort, desc: tableQuery.direction === "desc" },
  ]
  const pagination: PaginationState = {
    pageIndex: tableQuery.page - 1,
    pageSize: tableQuery.pageSize,
  }
  const columns = helper.columns([
    helper.accessor("occurredAt", {
      header: "Date",
      cell: (info) => formatDay(info.getValue()),
    }),
    helper.accessor("customerName", {
      id: "customer",
      header: "Customer",
      cell: (info) => (
        <Link href={customerProfileHref(info.row.original.customerId, scope)}>{info.getValue()}</Link>
      ),
    }),
    helper.accessor("plan", {
      header: "Plan",
      enableSorting: false,
      cell: (info) => planLabel(info.getValue()),
    }),
    helper.accessor("amountCents", {
      header: "Amount",
      cell: (info) => formatCents(info.getValue()),
    }),
    helper.accessor("status", {
      header: "Status",
      cell: (info) => transactionStatusLabel(info.getValue()),
    }),
  ])

  const table = useTable({
    features,
    columns,
    data: transactions ?? emptyTransactions,
    manualSorting: true,
    manualPagination: true,
    enableMultiSort: false,
    enableSortingRemoval: false,
    rowCount: total,
    state: { sorting, pagination },
    onSortingChange: (updater) => {
      const next = typeof updater === "function" ? updater(sorting) : updater
      const first = next[0]
      const sort = SORTABLE.find((field) => field === first?.id)
      if (!sort) {
        return
      }
      onTableChange({
        ...tableQuery,
        sort,
        direction: first?.desc ? "desc" : "asc",
        page: 1,
      })
    },
    onPaginationChange: (updater) => {
      const next = typeof updater === "function" ? updater(pagination) : updater
      onTableChange({
        ...tableQuery,
        page: next.pageIndex + 1,
        pageSize: next.pageSize,
      })
    },
  })

  if (loading) {
    return <Skeleton height="72" />
  }

  if (error) {
    return (
      <Stack gap="2">
        <Text role="alert" color="fg.error" fontSize="sm">
          {error}
        </Text>
        <Button size="sm" variant="outline" onClick={onRetry} alignSelf="start">
          Retry
        </Button>
      </Stack>
    )
  }

  if (!transactions || transactions.length === 0) {
    return (
      <Text color="fg.muted" fontSize="sm">
        No transactions match these filters.
      </Text>
    )
  }

  const pageCount = Math.max(1, table.getPageCount())

  return (
    <Stack gap="3">
      <Table.ScrollArea>
        <Table.Root size="sm">
          <Table.Header>
            {table.getHeaderGroups().map((group) => (
              <Table.Row key={group.id}>
                {group.headers.map((header) => {
                  const sorted = header.column.getCanSort() ? header.column.getIsSorted() : false
                  return (
                    <Table.ColumnHeader
                      key={header.id}
                      aria-sort={
                        sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : "none"
                      }
                    >
                      {header.column.getCanSort() ? (
                        <Button
                          variant="plain"
                          size="sm"
                          px="0"
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          <table.FlexRender header={header} />
                          {sorted === "asc" ? " ↑" : null}
                          {sorted === "desc" ? " ↓" : null}
                        </Button>
                      ) : header.isPlaceholder ? null : (
                        <table.FlexRender header={header} />
                      )}
                    </Table.ColumnHeader>
                  )
                })}
              </Table.Row>
            ))}
          </Table.Header>
          <Table.Body>
            {table.getRowModel().rows.map((row) => (
              <Table.Row key={row.id}>
                {row.getAllCells().map((cell) => (
                  <Table.Cell key={cell.id}>
                    <table.FlexRender cell={cell} />
                  </Table.Cell>
                ))}
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </Table.ScrollArea>
      <Flex gap="3" align="center" wrap="wrap">
        <Button
          size="sm"
          variant="outline"
          disabled={!table.getCanPreviousPage()}
          onClick={() => table.previousPage()}
        >
          Previous
        </Button>
        <Button
          size="sm"
          variant="outline"
          disabled={!table.getCanNextPage()}
          onClick={() => table.nextPage()}
        >
          Next
        </Button>
        <Text color="fg.muted" fontSize="sm">
          Page {tableQuery.page} of {pageCount} · {total} transactions
        </Text>
      </Flex>
    </Stack>
  )
}
