import { Heading, Link, Stack, Text } from "@chakra-ui/react"
import NextLink from "next/link"

export function AccessDenied() {
  return (
    <Stack gap="2">
      <Heading size="lg">Access denied</Heading>
      <Text color="fg.muted">You do not have access to this page.</Text>
      <Link asChild alignSelf="start">
        <NextLink href="/">Back to overview</NextLink>
      </Link>
    </Stack>
  )
}
