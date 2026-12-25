import { readScope, scopeQuery, type ScopeParams } from "../filters/scope"
import {
  SUBSCRIPTION_STATUSES,
  TRANSACTION_STATUSES,
  type SortDirection,
  type SubscriptionSort,
  type SubscriptionStatus,
  type TransactionSort,
  type TransactionStatus,
} from "../../server/api/types"

export const DEFAULT_PAGE_SIZE = 20

export type SubscriptionTableQuery = {
  search: string
  status: SubscriptionStatus | "ALL"
  sort: SubscriptionSort
  direction: SortDirection
  page: number
  pageSize: number
}

export type TransactionTableQuery = {
  search: string
  status: TransactionStatus | "ALL"
  sort: TransactionSort
  direction: SortDirection
  page: number
  pageSize: number
}

export type BillingListRead<T> =
  | { ok: true; scopeOk: true; scope: ScopeParams; table: T }
  | { ok: false; scopeOk: boolean; error: string; scope: ScopeParams; table: T }

const SUBSCRIPTION_SORTS: SubscriptionSort[] = [
  "customer",
  "plan",
  "status",
  "mrrCents",
  "startedAt",
  "currentPeriodEnd",
]
const TRANSACTION_SORTS: TransactionSort[] = ["customer", "amountCents", "status", "occurredAt"]
const DIRECTIONS: SortDirection[] = ["asc", "desc"]

export function defaultSubscriptionTable(): SubscriptionTableQuery {
  return {
    search: "",
    status: "ALL",
    sort: "currentPeriodEnd",
    direction: "asc",
    page: 1,
    pageSize: DEFAULT_PAGE_SIZE,
  }
}

export function defaultTransactionTable(): TransactionTableQuery {
  return {
    search: "",
    status: "ALL",
    sort: "occurredAt",
    direction: "desc",
    page: 1,
    pageSize: DEFAULT_PAGE_SIZE,
  }
}

export function readSubscriptionList(params: URLSearchParams): BillingListRead<SubscriptionTableQuery> {
  return readBillingList(params, readSubscriptionTable)
}

export function readTransactionList(params: URLSearchParams): BillingListRead<TransactionTableQuery> {
  return readBillingList(params, readTransactionTable)
}

export function subscriptionListQuery(scope: ScopeParams, table: SubscriptionTableQuery) {
  return billingQuery(scope, table)
}

export function transactionListQuery(scope: ScopeParams, table: TransactionTableQuery) {
  return billingQuery(scope, table)
}

export function subscriptionListHref(
  pathname: string,
  scope: ScopeParams,
  table: SubscriptionTableQuery,
) {
  return billingHref(pathname, scope, table, defaultSubscriptionTable())
}

export function transactionListHref(
  pathname: string,
  scope: ScopeParams,
  table: TransactionTableQuery,
) {
  return billingHref(pathname, scope, table, defaultTransactionTable())
}

function readBillingList<T>(
  params: URLSearchParams,
  readTable: (params: URLSearchParams) => { ok: true; value: T } | { ok: false; error: string; value: T },
): BillingListRead<T> {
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

function billingQuery(
  scope: ScopeParams,
  table: { search: string; status: string; sort: string; direction: string; page: number; pageSize: number },
) {
  const params = new URLSearchParams(scopeQuery(scope))
  if (table.search) {
    params.set("search", table.search)
  }
  if (table.status !== "ALL") {
    params.set("status", table.status)
  }
  params.set("sort", table.sort)
  params.set("direction", table.direction)
  params.set("page", String(table.page))
  params.set("pageSize", String(table.pageSize))
  return params.toString()
}

function billingHref(
  pathname: string,
  scope: ScopeParams,
  table: { search: string; status: string; sort: string; direction: string; page: number; pageSize: number },
  fallback: { sort: string; direction: string; pageSize: number },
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
  if (table.sort !== fallback.sort) {
    params.set("sort", table.sort)
  }
  if (table.direction !== fallback.direction) {
    params.set("direction", table.direction)
  }
  if (table.page !== 1) {
    params.set("page", String(table.page))
  }
  if (table.pageSize !== fallback.pageSize) {
    params.set("pageSize", String(table.pageSize))
  }
  return `${pathname}?${params.toString()}`
}

function readSubscriptionTable(
  params: URLSearchParams,
): { ok: true; value: SubscriptionTableQuery } | { ok: false; error: string; value: SubscriptionTableQuery } {
  const fallback = defaultSubscriptionTable()
  const parsed = readShared(params, fallback)
  const statusValue = params.get("status")
  const sortValue = params.get("sort") ?? fallback.sort
  const value: SubscriptionTableQuery = {
    ...parsed.shared,
    status: statusValue !== null && isSubscriptionStatus(statusValue) ? statusValue : "ALL",
    sort: isSubscriptionSort(sortValue) ? sortValue : fallback.sort,
  }

  if (statusValue !== null && !isSubscriptionStatus(statusValue)) {
    return { ok: false, error: "Choose a valid status.", value }
  }
  if (!isSubscriptionSort(sortValue)) {
    return { ok: false, error: "Choose a valid sort field.", value }
  }
  if (parsed.error) {
    return { ok: false, error: parsed.error, value }
  }
  return { ok: true, value }
}

function readTransactionTable(
  params: URLSearchParams,
): { ok: true; value: TransactionTableQuery } | { ok: false; error: string; value: TransactionTableQuery } {
  const fallback = defaultTransactionTable()
  const parsed = readShared(params, fallback)
  const statusValue = params.get("status")
  const sortValue = params.get("sort") ?? fallback.sort
  const value: TransactionTableQuery = {
    ...parsed.shared,
    status: statusValue !== null && isTransactionStatus(statusValue) ? statusValue : "ALL",
    sort: isTransactionSort(sortValue) ? sortValue : fallback.sort,
  }

  if (statusValue !== null && !isTransactionStatus(statusValue)) {
    return { ok: false, error: "Choose a valid status.", value }
  }
  if (!isTransactionSort(sortValue)) {
    return { ok: false, error: "Choose a valid sort field.", value }
  }
  if (parsed.error) {
    return { ok: false, error: parsed.error, value }
  }
  return { ok: true, value }
}

function readShared(
  params: URLSearchParams,
  fallback: { direction: SortDirection; page: number; pageSize: number },
) {
  const search = params.get("search")?.trim() ?? ""
  const directionValue = params.get("direction") ?? fallback.direction
  const pageValue = params.get("page")
  const pageSizeValue = params.get("pageSize")
  const page = pageValue === null ? fallback.page : Number(pageValue)
  const pageSize = pageSizeValue === null ? fallback.pageSize : Number(pageSizeValue)
  const shared = {
    search,
    direction: isDirection(directionValue) ? directionValue : fallback.direction,
    page: isPage(page) ? page : fallback.page,
    pageSize: isPageSize(pageSize) ? pageSize : fallback.pageSize,
  }

  if (!isDirection(directionValue)) {
    return { shared, error: "Choose ascending or descending." }
  }
  if (pageValue !== null && !isPage(page)) {
    return { shared, error: "Enter a valid page." }
  }
  if (pageSizeValue !== null && !isPageSize(pageSize)) {
    return { shared, error: "Enter a valid page size." }
  }
  return { shared, error: undefined }
}

function isSubscriptionStatus(value: string): value is SubscriptionStatus {
  return SUBSCRIPTION_STATUSES.some((status) => status === value)
}

function isTransactionStatus(value: string): value is TransactionStatus {
  return TRANSACTION_STATUSES.some((status) => status === value)
}

function isSubscriptionSort(value: string): value is SubscriptionSort {
  return SUBSCRIPTION_SORTS.some((sort) => sort === value)
}

function isTransactionSort(value: string): value is TransactionSort {
  return TRANSACTION_SORTS.some((sort) => sort === value)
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
