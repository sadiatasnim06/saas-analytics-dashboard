import { Card, SimpleGrid, Stack, Text } from "@chakra-ui/react"
import type { CustomerProfile } from "@/server/api/types"
import { formatOptionalDate, formatSignedUp, planLabel, statusLabel } from "./labels"

export function ProfileDetails({ customer }: { customer: CustomerProfile }) {
  return (
    <Card.Root>
      <Card.Body>
        <Stack gap="4">
          <Stack gap="1">
            <Text fontSize="xl" fontWeight="semibold">
              {customer.name}
            </Text>
            <Text color="fg.muted">{customer.email}</Text>
          </Stack>
          <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} gap="4">
            <Fact label="Company" value={customer.company} />
            <Fact label="Country" value={customer.country} />
            <Fact label="Status" value={statusLabel(customer.status)} />
            <Fact label="Plan" value={planLabel(customer.plan)} />
            <Fact label="At risk" value={customer.atRisk ? "Yes" : "No"} />
            <Fact label="Signed up" value={formatSignedUp(customer.signedUpAt)} />
            <Fact label="Trial started" value={formatOptionalDate(customer.trialStartedAt)} />
            <Fact label="Activated" value={formatOptionalDate(customer.activatedAt)} />
          </SimpleGrid>
        </Stack>
      </Card.Body>
    </Card.Root>
  )
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <Stack gap="1">
      <Text color="fg.muted" fontSize="sm">
        {label}
      </Text>
      <Text>{value}</Text>
    </Stack>
  )
}
