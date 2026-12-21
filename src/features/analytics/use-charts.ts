"use client"

import { useQuery } from "@tanstack/react-query"
import type { ScopeParams } from "@/features/filters/scope"
import { scopeQuery } from "@/features/filters/scope"
import { getCharts } from "@/lib/api-client"

export function useCharts(scope: ScopeParams) {
  return useQuery({
    queryKey: ["metrics", "charts", scopeQuery(scope)],
    queryFn: () => getCharts(scope),
  })
}
