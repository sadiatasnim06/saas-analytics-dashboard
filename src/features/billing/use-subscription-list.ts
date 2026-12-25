"use client"

import { useQuery } from "@tanstack/react-query"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import type { ScopeParams } from "@/features/filters/scope"
import { getSubscriptions } from "@/lib/api-client"
import {
  readSubscriptionList,
  subscriptionListHref,
  subscriptionListQuery,
  type SubscriptionTableQuery,
} from "./query"

export function useSubscriptionList() {
  const params = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()
  const read = readSubscriptionList(params)

  function write(scope: ScopeParams, table: SubscriptionTableQuery) {
    const href = subscriptionListHref(pathname, scope, table)
    if (`${pathname}?${params.toString()}` === href) {
      return
    }
    router.push(href)
  }

  const query = useQuery({
    queryKey: ["subscriptions", read.ok ? subscriptionListQuery(read.scope, read.table) : "invalid"],
    queryFn: () => getSubscriptions(read.scope, read.table),
    enabled: read.ok,
  })

  return { read, write, query }
}
