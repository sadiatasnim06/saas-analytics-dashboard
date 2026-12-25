"use client"

import { Button, Field, Flex, Input, NativeSelect } from "@chakra-ui/react"
import { useState } from "react"

const PAGE_SIZES = [10, 20, 50]

export function BillingControls<Status extends string>({
  table,
  statuses,
  statusLabel,
  onChange,
}: {
  table: { search: string; status: Status | "ALL"; pageSize: number; page: number }
  statuses: readonly Status[]
  statusLabel: (status: Status) => string
  onChange: (table: { search: string; status: Status | "ALL"; pageSize: number; page: number }) => void
}) {
  const [search, setSearch] = useState(table.search)

  function commitSearch() {
    const next = search.trim()
    if (next === table.search) {
      return
    }
    onChange({ ...table, search: next, page: 1 })
  }

  return (
    <Flex gap="3" wrap="wrap" align="end">
      <Field.Root maxW="64" flex="1">
        <Field.Label>Search</Field.Label>
        <Flex gap="2">
          <Input
            value={search}
            placeholder="Name or email"
            onChange={(event) => setSearch(event.target.value)}
            onBlur={commitSearch}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                commitSearch()
              }
            }}
          />
          <Button variant="outline" onClick={commitSearch}>
            Search
          </Button>
        </Flex>
      </Field.Root>
      <Field.Root maxW="44">
        <Field.Label>Status</Field.Label>
        <NativeSelect.Root>
          <NativeSelect.Field
            value={table.status}
            onChange={(event) => {
              const status = readStatus(event.target.value, statuses)
              if (status) {
                onChange({ ...table, status, page: 1 })
              }
            }}
          >
            <option value="ALL">All statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {statusLabel(status)}
              </option>
            ))}
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>
      </Field.Root>
      <Field.Root maxW="32">
        <Field.Label>Rows</Field.Label>
        <NativeSelect.Root>
          <NativeSelect.Field
            value={String(table.pageSize)}
            onChange={(event) => {
              const pageSize = Number(event.target.value)
              if (PAGE_SIZES.includes(pageSize) || pageSize === table.pageSize) {
                onChange({ ...table, pageSize, page: 1 })
              }
            }}
          >
            {pageSizeOptions(table.pageSize).map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>
      </Field.Root>
    </Flex>
  )
}

function readStatus<Status extends string>(
  value: string,
  statuses: readonly Status[],
): Status | "ALL" | undefined {
  if (value === "ALL") {
    return "ALL"
  }
  return statuses.find((status) => status === value)
}

function pageSizeOptions(pageSize: number) {
  return PAGE_SIZES.includes(pageSize) ? PAGE_SIZES : [...PAGE_SIZES, pageSize].sort((a, b) => a - b)
}
