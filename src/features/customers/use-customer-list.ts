"use client"

import { useQuery } from "@tanstack/react-query"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import type { ScopeParams } from "@/features/filters/scope"
import { getCustomers } from "@/lib/api-client"
import {
  customerListHref,
  customerListQuery,
  readCustomerList,
  type CustomerTableQuery,
} from "./query"

export function useCustomerList() {
  const params = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()
  const read = readCustomerList(params)

  function write(scope: ScopeParams, table: CustomerTableQuery) {
    const href = customerListHref(pathname, scope, table)
    if (`${pathname}?${params.toString()}` === href) {
      return
    }
    router.push(href)
  }

  const query = useQuery({
    queryKey: ["customers", read.ok ? customerListQuery(read.scope, read.table) : "invalid"],
    queryFn: () => getCustomers(read.scope, read.table),
    enabled: read.ok,
  })

  return { read, write, query }
}
