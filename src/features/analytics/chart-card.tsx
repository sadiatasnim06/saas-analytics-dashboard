import { Button, Card, Heading, Skeleton, Stack, Text } from "@chakra-ui/react"
import type { ReactNode } from "react"

export function ChartCard({
  title,
  description,
  loading,
  error,
  empty,
  onRetry,
  children,
}: {
  title: string
  description: string
  loading: boolean
  error?: string
  empty?: string
  onRetry: () => void
  children: ReactNode
}) {
  return (
    <Card.Root>
      <Card.Body>
        <Stack gap="3">
          <Stack gap="1">
            <Heading size="sm">{title}</Heading>
            <Text color="fg.muted" fontSize="sm">
              {description}
            </Text>
          </Stack>
          {loading ? <Skeleton height="56" /> : null}
          {!loading && error ? (
            <Stack gap="2">
              <Text role="alert" color="fg.error" fontSize="sm">
                {error}
              </Text>
              <Button size="sm" variant="outline" onClick={onRetry} alignSelf="start">
                Retry
              </Button>
            </Stack>
          ) : null}
          {!loading && !error && empty ? (
            <Text color="fg.muted" fontSize="sm">
              {empty}
            </Text>
          ) : null}
          {!loading && !error && !empty ? children : null}
        </Stack>
      </Card.Body>
    </Card.Root>
  )
}
