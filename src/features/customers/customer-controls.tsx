"use client"

import { Button, Field, Flex, Input, NativeSelect } from "@chakra-ui/react"
import { useState } from "react"
import { CUSTOMER_STATUSES, type CustomerStatus } from "@/server/api/types"
import { statusLabel } from "./labels"
import type { AtRiskFilter, CustomerTableQuery } from "./query"

const PAGE_SIZES = [10, 20, 50]

export function CustomerControls({
  table,
  onChange,
}: {
  table: CustomerTableQuery
  onChange: (table: CustomerTableQuery) => void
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
            placeholder="Name, email, or company"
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
              const status = readStatus(event.target.value)
              if (status) {
                onChange({ ...table, status, page: 1 })
              }
            }}
          >
            <option value="ALL">All statuses</option>
            {CUSTOMER_STATUSES.map((status) => (
              <option key={status} value={status}>
                {statusLabel(status)}
              </option>
            ))}
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>
      </Field.Root>
      <Field.Root maxW="44">
        <Field.Label>At risk</Field.Label>
        <NativeSelect.Root>
          <NativeSelect.Field
            value={table.atRisk}
            onChange={(event) => {
              const atRisk = readAtRisk(event.target.value)
              if (atRisk) {
                onChange({ ...table, atRisk, page: 1 })
              }
            }}
          >
            <option value="ALL">All customers</option>
            <option value="true">At risk</option>
            <option value="false">Not at risk</option>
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

function readStatus(value: string): CustomerStatus | "ALL" | undefined {
  if (value === "ALL") {
    return "ALL"
  }
  return CUSTOMER_STATUSES.find((status) => status === value)
}

function readAtRisk(value: string): AtRiskFilter | undefined {
  if (value === "ALL" || value === "true" || value === "false") {
    return value
  }
  return undefined
}

function pageSizeOptions(pageSize: number) {
  return PAGE_SIZES.includes(pageSize) ? PAGE_SIZES : [...PAGE_SIZES, pageSize].sort((a, b) => a - b)
}
