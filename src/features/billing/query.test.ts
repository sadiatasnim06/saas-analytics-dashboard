import { describe, expect, it } from "vitest"
import { defaultScope } from "../filters/scope"
import {
  defaultSubscriptionTable,
  defaultTransactionTable,
  readSubscriptionList,
  readTransactionList,
  subscriptionListHref,
  subscriptionListQuery,
  transactionListHref,
  transactionListQuery,
} from "./query"

describe("readSubscriptionList", () => {
  it("sorts by renewal date when the URL has no table controls", () => {
    expect(readSubscriptionList(new URLSearchParams())).toEqual({
      ok: true,
      scopeOk: true,
      scope: defaultScope(),
      table: defaultSubscriptionTable(),
    })
  })

  it("keeps search, status, sort, and paging", () => {
    const result = readSubscriptionList(
      new URLSearchParams(
        "from=2026-01-01&to=2026-03-31&period=week&plan=GROWTH&search=%20ada%20&status=PAST_DUE&sort=mrrCents&direction=desc&page=2&pageSize=10",
      ),
    )

    expect(result).toEqual({
      ok: true,
      scopeOk: true,
      scope: { from: "2026-01-01", to: "2026-03-31", period: "week", plan: "GROWTH" },
      table: {
        search: "ada",
        status: "PAST_DUE",
        sort: "mrrCents",
        direction: "desc",
        page: 2,
        pageSize: 10,
      },
    })
  })

  it("rejects an unknown subscription status", () => {
    const result = readSubscriptionList(new URLSearchParams("status=TRIALING"))

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.error).toBe("Choose a valid status.")
    }
  })
})

describe("readTransactionList", () => {
  it("sorts newest first when the URL has no table controls", () => {
    expect(readTransactionList(new URLSearchParams())).toEqual({
      ok: true,
      scopeOk: true,
      scope: defaultScope(),
      table: defaultTransactionTable(),
    })
  })

  it("rejects a page size above 100", () => {
    const result = readTransactionList(new URLSearchParams("pageSize=101"))

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.error).toBe("Enter a valid page size.")
    }
  })
})

describe("billing list URLs", () => {
  it("sends the range and subscription controls the API expects", () => {
    const query = new URLSearchParams(
      subscriptionListQuery(defaultScope(), {
        ...defaultSubscriptionTable(),
        search: "ada",
        status: "ACTIVE",
        page: 2,
      }),
    )

    expect(query.get("from")).toBe("2025-12-01T00:00:00.000Z")
    expect(query.get("to")).toBe("2026-12-01T23:59:59.999Z")
    expect(query.get("search")).toBe("ada")
    expect(query.get("status")).toBe("ACTIVE")
    expect(query.get("sort")).toBe("currentPeriodEnd")
    expect(query.get("direction")).toBe("asc")
    expect(query.get("page")).toBe("2")
  })

  it("omits default transaction controls from the page URL", () => {
    expect(transactionListHref("/transactions", defaultScope(), defaultTransactionTable())).toBe(
      "/transactions?from=2025-12-01&to=2026-12-01&period=month&plan=ALL",
    )
    expect(subscriptionListHref("/subscriptions", defaultScope(), defaultSubscriptionTable())).toBe(
      "/subscriptions?from=2025-12-01&to=2026-12-01&period=month&plan=ALL",
    )
  })

  it("sends failed payments newest first", () => {
    const query = new URLSearchParams(
      transactionListQuery(defaultScope(), {
        ...defaultTransactionTable(),
        status: "FAILED",
      }),
    )

    expect(query.get("status")).toBe("FAILED")
    expect(query.get("sort")).toBe("occurredAt")
    expect(query.get("direction")).toBe("desc")
  })
})
