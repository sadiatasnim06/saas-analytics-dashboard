import { readScope, scopeQuery, type ScopeParams } from "../filters/scope"
import {
  CUSTOMER_STATUSES,
  type CustomerSort,
  type CustomerStatus,
  type SortDirection,
} from "../../server/api/types"

export const DEFAULT_PAGE_SIZE = 20

export type AtRiskFilter = "ALL" | "true" | "false"

export type CustomerTableQuery = {
  search: string
  status: CustomerStatus | "ALL"
  atRisk: AtRiskFilter
  sort: CustomerSort
  direction: SortDirection
  page: number
  pageSize: number
}

export type CustomerListRead =
  | { ok: true; scopeOk: true; scope: ScopeParams; table: CustomerTableQuery }
  | {
      ok: false
      scopeOk: boolean
      error: string
      scope: ScopeParams
      table: CustomerTableQuery
    }

const SORTS: CustomerSort[] = ["name", "email", "company", "status", "signedUpAt"]
const DIRECTIONS: SortDirection[] = ["asc", "desc"]

export function defaultCustomerTable(): CustomerTableQuery {
  return {
    search: "",
    status: "ALL",
    atRisk: "ALL",
    sort: "name",
    direction: "asc",
    page: 1,
    pageSize: DEFAULT_PAGE_SIZE,
  }
}

export function readCustomerList(params: URLSearchParams): CustomerListRead {
  const scope = readScope(params)
  const table = readTable(params)
  if (!scope.ok) {
    return {
      ok: false,
      scopeOk: false,
      error: scope.error,
      scope: scope.value,
      table: table.value,
    }
  }
  if (!table.ok) {
    return {
      ok: false,
      scopeOk: true,
      error: table.error,
      scope: scope.value,
      table: table.value,
    }
  }
  return { ok: true, scopeOk: true, scope: scope.value, table: table.value }
}

export function customerListQuery(scope: ScopeParams, table: CustomerTableQuery) {
  const params = new URLSearchParams(scopeQuery(scope))
  if (table.search) {
    params.set("search", table.search)
  }
  if (table.status !== "ALL") {
    params.set("status", table.status)
  }
  if (table.atRisk !== "ALL") {
    params.set("atRisk", table.atRisk)
  }
  params.set("sort", table.sort)
  params.set("direction", table.direction)
  params.set("page", String(table.page))
  params.set("pageSize", String(table.pageSize))
  return params.toString()
}

export function customerListHref(
  pathname: string,
  scope: ScopeParams,
  table: CustomerTableQuery,
) {
  const params = new URLSearchParams({
    from: scope.from,
    to: scope.to,
    period: scope.period,
    plan: scope.plan,
  })
  if (table.search) {
    params.set("search", table.search)
  }
  if (table.status !== "ALL") {
    params.set("status", table.status)
  }
  if (table.atRisk !== "ALL") {
    params.set("atRisk", table.atRisk)
  }
  if (table.sort !== "name") {
    params.set("sort", table.sort)
  }
  if (table.direction !== "asc") {
    params.set("direction", table.direction)
  }
  if (table.page !== 1) {
    params.set("page", String(table.page))
  }
  if (table.pageSize !== DEFAULT_PAGE_SIZE) {
    params.set("pageSize", String(table.pageSize))
  }
  return `${pathname}?${params.toString()}`
}

export function customerProfileHref(id: string, scope: ScopeParams) {
  const params = new URLSearchParams({
    from: scope.from,
    to: scope.to,
    period: scope.period,
    plan: scope.plan,
  })
  return `/customers/${id}?${params.toString()}`
}

function readTable(
  params: URLSearchParams,
): { ok: true; value: CustomerTableQuery } | { ok: false; error: string; value: CustomerTableQuery } {
  const fallback = defaultCustomerTable()
  const search = params.get("search")?.trim() ?? ""
  const statusValue = params.get("status")
  const atRiskValue = params.get("atRisk")
  const sortValue = params.get("sort") ?? fallback.sort
  const directionValue = params.get("direction") ?? fallback.direction
  const pageValue = params.get("page")
  const pageSizeValue = params.get("pageSize")
  const status = statusValue === null ? "ALL" : statusValue
  const atRisk = atRiskValue === null ? "ALL" : atRiskValue
  const page = pageValue === null ? fallback.page : Number(pageValue)
  const pageSize = pageSizeValue === null ? fallback.pageSize : Number(pageSizeValue)
  const value: CustomerTableQuery = {
    search,
    status: isStatus(status) ? status : "ALL",
    atRisk: isAtRisk(atRisk) ? atRisk : "ALL",
    sort: isSort(sortValue) ? sortValue : fallback.sort,
    direction: isDirection(directionValue) ? directionValue : fallback.direction,
    page: isPage(page) ? page : fallback.page,
    pageSize: isPageSize(pageSize) ? pageSize : fallback.pageSize,
  }

  if (statusValue !== null && !isStatus(statusValue)) {
    return { ok: false, error: "Choose a valid status.", value }
  }
  if (atRiskValue !== null && !isAtRisk(atRiskValue)) {
    return { ok: false, error: "Choose true or false for at-risk.", value }
  }
  if (!isSort(sortValue)) {
    return { ok: false, error: "Choose a valid sort field.", value }
  }
  if (!isDirection(directionValue)) {
    return { ok: false, error: "Choose ascending or descending.", value }
  }
  if (pageValue !== null && !isPage(page)) {
    return { ok: false, error: "Enter a valid page.", value }
  }
  if (pageSizeValue !== null && !isPageSize(pageSize)) {
    return { ok: false, error: "Enter a valid page size.", value }
  }

  return { ok: true, value }
}

function isStatus(value: string): value is CustomerStatus {
  return CUSTOMER_STATUSES.some((status) => status === value)
}

function isAtRisk(value: string): value is Exclude<AtRiskFilter, "ALL"> {
  return value === "true" || value === "false"
}

function isSort(value: string): value is CustomerSort {
  return SORTS.some((sort) => sort === value)
}

function isDirection(value: string): value is SortDirection {
  return DIRECTIONS.some((direction) => direction === value)
}

function isPage(value: number) {
  return Number.isInteger(value) && value >= 1 && value <= 10000
}

function isPageSize(value: number) {
  return Number.isInteger(value) && value >= 1 && value <= 100
}
