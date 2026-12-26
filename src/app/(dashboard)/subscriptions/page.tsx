import { Text } from "@chakra-ui/react"
import { Suspense } from "react"
import { AdminGate } from "@/components/layout/admin-gate"
import { SubscriptionsScreen } from "@/features/billing/subscriptions-screen"

export const metadata = {
  title: "Subscriptions",
}

export default function SubscriptionsPage() {
  return (
    <Suspense fallback={<Text color="fg.muted">Loading subscriptions</Text>}>
      <AdminGate>
        <SubscriptionsScreen />
      </AdminGate>
    </Suspense>
  )
}
