"use client"

import { useQuery } from "@tanstack/react-query"
import type { ScopeParams } from "@/features/filters/scope"
import { scopeQuery } from "@/features/filters/scope"
import { getCustomerProfile } from "@/lib/api-client"

export function useCustomerProfile(id: string, scope: ScopeParams, enabled: boolean) {
  return useQuery({
    queryKey: ["customers", id, scopeQuery(scope)],
    queryFn: () => getCustomerProfile(id, scope),
    enabled,
  })
}
