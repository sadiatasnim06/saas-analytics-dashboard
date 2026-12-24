import { Card, Heading, Stack, Table, Text } from "@chakra-ui/react"
import { formatCents } from "@/features/overview/format"
import type { SubscriptionListItem } from "@/server/api/types"
import {
  formatOptionalDate,
  formatSignedUp,
  intervalLabel,
  planLabel,
  subscriptionStatusLabel,
} from "./labels"

export function ProfileSubscriptions({
  subscriptions,
}: {
  subscriptions: SubscriptionListItem[]
}) {
  return (
    <Card.Root>
      <Card.Body>
        <Stack gap="3">
          <Heading size="sm">Subscriptions</Heading>
          {subscriptions.length === 0 ? (
            <Text color="fg.muted" fontSize="sm">
              This customer has no subscription.
            </Text>
          ) : (
            <Table.ScrollArea>
              <Table.Root size="sm">
                <Table.Header>
                  <Table.Row>
                    <Table.ColumnHeader>Plan</Table.ColumnHeader>
                    <Table.ColumnHeader>Status</Table.ColumnHeader>
                    <Table.ColumnHeader>Interval</Table.ColumnHeader>
                    <Table.ColumnHeader>MRR</Table.ColumnHeader>
                    <Table.ColumnHeader>Started</Table.ColumnHeader>
                    <Table.ColumnHeader>Renews</Table.ColumnHeader>
                    <Table.ColumnHeader>Canceled</Table.ColumnHeader>
                    <Table.ColumnHeader>Cancel at period end</Table.ColumnHeader>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {subscriptions.map((subscription) => (
                    <Table.Row key={subscription.id}>
                      <Table.Cell>{planLabel(subscription.plan)}</Table.Cell>
                      <Table.Cell>{subscriptionStatusLabel(subscription.status)}</Table.Cell>
                      <Table.Cell>{intervalLabel(subscription.interval)}</Table.Cell>
                      <Table.Cell>{formatCents(subscription.mrrCents)}</Table.Cell>
                      <Table.Cell>{formatSignedUp(subscription.startedAt)}</Table.Cell>
                      <Table.Cell>{formatSignedUp(subscription.currentPeriodEnd)}</Table.Cell>
                      <Table.Cell>{formatOptionalDate(subscription.canceledAt)}</Table.Cell>
                      <Table.Cell>{subscription.cancelAtPeriodEnd ? "Yes" : "No"}</Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Root>
            </Table.ScrollArea>
          )}
        </Stack>
      </Card.Body>
    </Card.Root>
  )
}
