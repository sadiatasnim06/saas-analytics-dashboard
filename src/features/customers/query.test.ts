import { describe, expect, it } from "vitest"
import { defaultScope } from "../filters/scope"
import {
  customerListHref,
  customerListQuery,
  defaultCustomerTable,
  readCustomerList,
} from "./query"

describe("readCustomerList", () => {
  it("uses the default range and table controls when the URL is empty", () => {
    expect(readCustomerList(new URLSearchParams())).toEqual({
      ok: true,
      scopeOk: true,
      scope: defaultScope(),
      table: defaultCustomerTable(),
    })
  })

  it("keeps search, status, at-risk, sort, and paging", () => {
    const result = readCustomerList(
      new URLSearchParams(
        "from=2026-01-01&to=2026-03-31&period=week&plan=GROWTH&search=%20acme%20&status=PAST_DUE&atRisk=true&sort=company&direction=desc&page=2&pageSize=10",
      ),
    )

    expect(result).toEqual({
      ok: true,
      scopeOk: true,
      scope: { from: "2026-01-01", to: "2026-03-31", period: "week", plan: "GROWTH" },
      table: {
        search: "acme",
        status: "PAST_DUE",
        atRisk: "true",
        sort: "company",
        direction: "desc",
        page: 2,
        pageSize: 10,
      },
    })
  })

  it("rejects an unknown status", () => {
    const result = readCustomerList(new URLSearchParams("status=LOST"))

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.error).toBe("Choose a valid status.")
    }
  })

  it("rejects a page size above 100", () => {
    const result = readCustomerList(new URLSearchParams("pageSize=101"))

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.error).toBe("Enter a valid page size.")
    }
  })
})

describe("customerListQuery", () => {
  it("sends the range and the table controls the API expects", () => {
    const query = new URLSearchParams(
      customerListQuery(defaultScope(), {
        ...defaultCustomerTable(),
        search: "acme",
        status: "ACTIVE",
        atRisk: "true",
        page: 2,
      }),
    )

    expect(query.get("from")).toBe("2025-12-01T00:00:00.000Z")
    expect(query.get("to")).toBe("2026-12-01T23:59:59.999Z")
    expect(query.get("search")).toBe("acme")
    expect(query.get("status")).toBe("ACTIVE")
    expect(query.get("atRisk")).toBe("true")
    expect(query.get("sort")).toBe("name")
    expect(query.get("page")).toBe("2")
    expect(query.get("pageSize")).toBe("20")
  })
})

describe("customerListHref", () => {
  it("omits default table controls from the page URL", () => {
    expect(customerListHref("/customers", defaultScope(), defaultCustomerTable())).toBe(
      "/customers?from=2025-12-01&to=2026-12-01&period=month&plan=ALL",
    )
  })
})
