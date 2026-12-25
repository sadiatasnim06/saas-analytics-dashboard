import { z } from "zod"
import type { SubscriptionTableQuery, TransactionTableQuery } from "@/features/billing/query"
import { subscriptionListQuery, transactionListQuery } from "@/features/billing/query"
import type { CustomerTableQuery } from "@/features/customers/query"
import { customerListQuery } from "@/features/customers/query"
import type { ScopeParams } from "@/features/filters/scope"
import { scopeQuery } from "@/features/filters/scope"
import type {
  ChartsResponse,
  CustomerList,
  CustomerProfile,
  SubscriptionList,
  TransactionList,
} from "@/server/api/types"
import type { OperationalMetrics, OverviewMetrics } from "@/server/metrics/types"

const ratioSchema = z.number().nullable()

const overviewSchema = z.object({
  mrrCents: z.number(),
  arrCents: z.number(),
  activeUsers: z.number(),
  subscriptions: z.number(),
  churnRate: ratioSchema,
  revenueGrowth: ratioSchema,
  arpuCents: z.number().nullable(),
  nrr: ratioSchema,
})

const operationsSchema = z.object({
  failedPayments: z.object({
    count: z.number(),
    amountCents: z.number(),
  }),
  paymentSuccessRate: ratioSchema,
  upcomingRenewals: z.number(),
  atRiskCustomers: z.number(),
  refundRate: ratioSchema,
})

const chartsSchema = z.object({
  revenueTrend: z.array(z.object({ start: z.string(), netCents: z.number() })),
  userGrowth: z.array(
    z.object({
      start: z.string(),
      newCustomers: z.number(),
      activeCustomers: z.number(),
    }),
  ),
  subscriptionDistribution: z.array(
    z.object({
      plan: z.enum(["STARTER", "GROWTH", "SCALE"]),
      subscriptions: z.number(),
    }),
  ),
  acquisition: z.array(z.object({ start: z.string(), customers: z.number() })),
  cohorts: z.array(z.object({ month: z.string(), retention: z.array(z.number()) })),
  mrrMovement: z.object({
    newCents: z.number(),
    expansionCents: z.number(),
    reactivationCents: z.number(),
    contractionCents: z.number(),
    churnedCents: z.number(),
  }),
  revenueByPlan: z.array(
    z.object({
      plan: z.enum(["STARTER", "GROWTH", "SCALE"]),
      netCents: z.number(),
    }),
  ),
  funnel: z.object({
    signedUp: z.number(),
    trial: z.number(),
    activated: z.number(),
    paying: z.number(),
    retained: z.number(),
  }),
})

export async function getOverview(scope: ScopeParams): Promise<OverviewMetrics> {
  return parseBody(await getJson(`/api/metrics/overview?${scopeQuery(scope)}`), overviewSchema, "overview")
}

export async function getCharts(scope: ScopeParams): Promise<ChartsResponse> {
  return parseBody(await getJson(`/api/metrics/charts?${scopeQuery(scope)}`), chartsSchema, "charts")
}

const customerListSchema = z.object({
  customers: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      email: z.string(),
      company: z.string(),
      country: z.string(),
      status: z.enum(["SIGNED_UP", "TRIALING", "ACTIVATED", "ACTIVE", "PAST_DUE", "CANCELED"]),
      plan: z.enum(["STARTER", "GROWTH", "SCALE"]).nullable(),
      signedUpAt: z.string(),
      atRisk: z.boolean(),
    }),
  ),
  page: z.number(),
  pageSize: z.number(),
  total: z.number(),
})

export async function getCustomers(
  scope: ScopeParams,
  table: CustomerTableQuery,
): Promise<CustomerList> {
  return parseBody(
    await getJson(`/api/customers?${customerListQuery(scope, table)}`),
    customerListSchema,
    "customers",
  )
}

const subscriptionSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  customerName: z.string(),
  plan: z.enum(["STARTER", "GROWTH", "SCALE"]),
  status: z.enum(["ACTIVE", "PAST_DUE", "CANCELED"]),
  interval: z.enum(["MONTH", "YEAR"]),
  mrrCents: z.number(),
  startedAt: z.string(),
  canceledAt: z.string().nullable(),
  currentPeriodEnd: z.string(),
  cancelAtPeriodEnd: z.boolean(),
})

const transactionSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  customerName: z.string(),
  subscriptionId: z.string(),
  plan: z.enum(["STARTER", "GROWTH", "SCALE"]).nullable(),
  amountCents: z.number(),
  status: z.enum(["SUCCEEDED", "FAILED", "REFUNDED"]),
  occurredAt: z.string(),
})

const customerProfileSchema = customerListSchema.shape.customers.element.extend({
  trialStartedAt: z.string().nullable(),
  activatedAt: z.string().nullable(),
  subscriptions: z.array(subscriptionSchema),
  transactions: z.array(transactionSchema),
})

export async function getCustomerProfile(id: string, scope: ScopeParams): Promise<CustomerProfile> {
  return parseBody(
    await getJson(`/api/customers/${encodeURIComponent(id)}?${scopeQuery(scope)}`),
    customerProfileSchema,
    "customer",
  )
}

const subscriptionListSchema = z.object({
  subscriptions: z.array(subscriptionSchema),
  page: z.number(),
  pageSize: z.number(),
  total: z.number(),
})

const transactionListSchema = z.object({
  transactions: z.array(transactionSchema),
  page: z.number(),
  pageSize: z.number(),
  total: z.number(),
})

export async function getSubscriptions(
  scope: ScopeParams,
  table: SubscriptionTableQuery,
): Promise<SubscriptionList> {
  return parseBody(
    await getJson(`/api/subscriptions?${subscriptionListQuery(scope, table)}`),
    subscriptionListSchema,
    "subscriptions",
  )
}

export async function getTransactions(
  scope: ScopeParams,
  table: TransactionTableQuery,
): Promise<TransactionList> {
  return parseBody(
    await getJson(`/api/transactions?${transactionListQuery(scope, table)}`),
    transactionListSchema,
    "transactions",
  )
}

export async function getOperations(scope: ScopeParams): Promise<OperationalMetrics> {
  return parseBody(
    await getJson(`/api/metrics/operations?${scopeQuery(scope)}`),
    operationsSchema,
    "operations",
  )
}

async function getJson(path: string): Promise<unknown> {
  let response: Response
  try {
    response = await fetch(path, { credentials: "same-origin" })
  } catch {
    throw new Error("Could not load this view. Try again.")
  }
  const body: unknown = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(readError(body, response.status))
  }
  return body
}

function parseBody<T>(body: unknown, schema: z.ZodType<T>, label: string): T {
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    throw new Error(`The ${label} response was not valid.`)
  }
  return parsed.data
}

function readError(body: unknown, status: number) {
  if (
    typeof body === "object" &&
    body !== null &&
    "error" in body &&
    typeof body.error === "string"
  ) {
    return body.error
  }
  if (status === 401) {
    return "Sign in required."
  }
  return "Could not load this view. Try again."
}
