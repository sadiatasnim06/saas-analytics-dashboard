import type {
  BillingInterval,
  CustomerStatus,
  SubscriptionStatus,
  TransactionStatus,
} from "@/server/api/types"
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

const SUBSCRIPTION_STATUS_LABELS: Record<SubscriptionStatus, string> = {
  ACTIVE: "Active",
  PAST_DUE: "Past due",
  CANCELED: "Canceled",
}

const TRANSACTION_STATUS_LABELS: Record<TransactionStatus, string> = {
  SUCCEEDED: "Succeeded",
  FAILED: "Failed",
  REFUNDED: "Refunded",
}

const INTERVAL_LABELS: Record<BillingInterval, string> = {
  MONTH: "Monthly",
  YEAR: "Yearly",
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

export function subscriptionStatusLabel(status: SubscriptionStatus) {
  return SUBSCRIPTION_STATUS_LABELS[status]
}

export function transactionStatusLabel(status: TransactionStatus) {
  return TRANSACTION_STATUS_LABELS[status]
}

export function intervalLabel(interval: BillingInterval) {
  return INTERVAL_LABELS[interval]
}

export function formatSignedUp(iso: string) {
  return signedUp.format(new Date(iso))
}

export function formatOptionalDate(iso: string | null) {
  return iso ? formatSignedUp(iso) : "—"
}
