"use client"

import { useQuery } from "@tanstack/react-query"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import type { ScopeParams } from "@/features/filters/scope"
import { getTransactions } from "@/lib/api-client"
import {
  readTransactionList,
  transactionListHref,
  transactionListQuery,
  type TransactionTableQuery,
} from "./query"

export function useTransactionList() {
  const params = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()
  const read = readTransactionList(params)

  function write(scope: ScopeParams, table: TransactionTableQuery) {
    const href = transactionListHref(pathname, scope, table)
    if (`${pathname}?${params.toString()}` === href) {
      return
    }
    router.push(href)
  }

  const query = useQuery({
    queryKey: ["transactions", read.ok ? transactionListQuery(read.scope, read.table) : "invalid"],
    queryFn: () => getTransactions(read.scope, read.table),
    enabled: read.ok,
  })

  return { read, write, query }
}
