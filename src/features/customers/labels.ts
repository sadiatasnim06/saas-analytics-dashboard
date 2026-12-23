import type { CustomerStatus } from "@/server/api/types"
import type { Plan } from "@/server/metrics/types"

const STATUS_LABELS: Record<CustomerStatus, string> = {
  SIGNED_UP: "Signed up",
  TRIALING: "Trialing",
  ACTIVATED: "Activated",
  ACTIVE: "Active",
  PAST_DUE: "Past due",
  CANCELED: "Canceled",
}

const PLAN_LABELS: Record<Plan, string> = {
  STARTER: "Starter",
  GROWTH: "Growth",
  SCALE: "Scale",
}

const signedUp = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
})

export function statusLabel(status: CustomerStatus) {
  return STATUS_LABELS[status]
}

export function planLabel(plan: Plan | null) {
  return plan ? PLAN_LABELS[plan] : "—"
}

export function formatSignedUp(iso: string) {
  return signedUp.format(new Date(iso))
}
