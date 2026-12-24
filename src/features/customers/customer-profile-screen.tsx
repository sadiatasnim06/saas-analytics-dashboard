"use client"

import { Button, Heading, Skeleton, Stack, Text } from "@chakra-ui/react"
import Link from "next/link"
import { FilterBar } from "@/features/filters/filter-bar"
import { scopeHref } from "@/features/filters/scope"
import { useMetricScope } from "@/features/filters/use-metric-scope"
import { ProfileDetails } from "./profile-details"
import { ProfilePayments } from "./profile-payments"
import { ProfileSubscriptions } from "./profile-subscriptions"
import { useCustomerProfile } from "./use-customer-profile"

export function CustomerProfileScreen({ id }: { id: string }) {
  const { scope, setScope } = useMetricScope()
  const query = useCustomerProfile(id, scope.value, scope.ok)
  const error = query.isError
    ? query.error instanceof Error
      ? query.error.message
      : "Could not load this view. Try again."
    : undefined
  const missing = error === "Customer not found."

  return (
    <Stack gap="6">
      <Stack gap="1">
        <Heading size="lg">Customer</Heading>
        <Text color="fg.muted">
          Account status, subscription, and payment history. At-risk uses the selected range and plan.
        </Text>
        {scope.ok ? (
          <Link href={scopeHref("/customers", scope.value)}>Back to customers</Link>
        ) : (
          <Link href="/customers">Back to customers</Link>
        )}
      </Stack>
      <FilterBar
        scope={scope.value}
        error={scope.ok ? undefined : scope.error}
        onChange={setScope}
      />
      {scope.ok && query.isPending ? <Skeleton height="40" /> : null}
      {scope.ok && missing ? (
        <Text role="alert" color="fg.muted">
          Customer not found.
        </Text>
      ) : null}
      {scope.ok && error && !missing ? (
        <Stack gap="2">
          <Text role="alert" color="fg.error" fontSize="sm">
            {error}
          </Text>
          <Button
            size="sm"
            variant="outline"
            alignSelf="start"
            onClick={() => {
              void query.refetch()
            }}
          >
            Retry
          </Button>
        </Stack>
      ) : null}
      {scope.ok && query.data ? (
        <>
          <ProfileDetails customer={query.data} />
          <ProfileSubscriptions subscriptions={query.data.subscriptions} />
          <ProfilePayments payments={query.data.transactions} />
        </>
      ) : null}
    </Stack>
  )
}
