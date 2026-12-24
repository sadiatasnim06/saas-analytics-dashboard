import { Card, Heading, Stack, Table, Text } from "@chakra-ui/react"
import { formatCents } from "@/features/overview/format"
import type { TransactionListItem } from "@/server/api/types"
import { formatSignedUp, planLabel, transactionStatusLabel } from "./labels"

export function ProfilePayments({ payments }: { payments: TransactionListItem[] }) {
  return (
    <Card.Root>
      <Card.Body>
        <Stack gap="3">
          <Heading size="sm">Payments</Heading>
          {payments.length === 0 ? (
            <Text color="fg.muted" fontSize="sm">
              This customer has no payments.
            </Text>
          ) : (
            <Table.ScrollArea>
              <Table.Root size="sm">
                <Table.Header>
                  <Table.Row>
                    <Table.ColumnHeader>Date</Table.ColumnHeader>
                    <Table.ColumnHeader>Plan</Table.ColumnHeader>
                    <Table.ColumnHeader>Amount</Table.ColumnHeader>
                    <Table.ColumnHeader>Status</Table.ColumnHeader>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {payments.map((payment) => (
                    <Table.Row key={payment.id}>
                      <Table.Cell>{formatSignedUp(payment.occurredAt)}</Table.Cell>
                      <Table.Cell>{planLabel(payment.plan)}</Table.Cell>
                      <Table.Cell>{formatCents(payment.amountCents)}</Table.Cell>
                      <Table.Cell>{transactionStatusLabel(payment.status)}</Table.Cell>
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
