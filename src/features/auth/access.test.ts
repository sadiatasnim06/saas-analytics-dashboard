import { describe, expect, it } from "vitest"
import { canViewNamedRecords } from "./access"
import { visibleNavItems } from "../../components/layout/nav-items"

describe("canViewNamedRecords", () => {
  it("lets an admin open customer and billing records", () => {
    expect(canViewNamedRecords("ADMIN")).toBe(true)
  })

  it("keeps named records away from an analyst", () => {
    expect(canViewNamedRecords("ANALYST")).toBe(false)
  })
})

describe("visibleNavItems", () => {
  it("shows every screen to an admin", () => {
    expect(visibleNavItems("ADMIN").map((item) => item.href)).toEqual([
      "/",
      "/analytics",
      "/customers",
      "/subscriptions",
      "/transactions",
    ])
  })

  it("hides customers, subscriptions, and transactions from an analyst", () => {
    expect(visibleNavItems("ANALYST").map((item) => item.href)).toEqual(["/", "/analytics"])
  })
})
