import { describe, expect, it } from "vitest"
import { formatBucketLabel, planLabel, seriesIsEmpty } from "./chart-format"

describe("chart labels", () => {
  it("names a monthly bucket by month and year", () => {
    expect(formatBucketLabel("2026-12-01T00:00:00.000Z", "month")).toBe("Dec 2026")
  })

  it("names a daily or weekly bucket by day and month", () => {
    expect(formatBucketLabel("2026-12-01T00:00:00.000Z", "week")).toBe("Dec 1")
    expect(formatBucketLabel("2026-06-15T00:00:00.000Z", "day")).toBe("Jun 15")
  })

  it("uses the plan display name", () => {
    expect(planLabel("GROWTH")).toBe("Growth")
  })

  it("treats a missing or all-zero series as empty", () => {
    expect(seriesIsEmpty([])).toBe(true)
    expect(seriesIsEmpty([0, 0])).toBe(true)
    expect(seriesIsEmpty([0, 2900])).toBe(false)
  })
})
