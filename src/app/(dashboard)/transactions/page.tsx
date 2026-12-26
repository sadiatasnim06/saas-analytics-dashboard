import { Text } from "@chakra-ui/react"
import { Suspense } from "react"
import { AdminGate } from "@/components/layout/admin-gate"
import { TransactionsScreen } from "@/features/billing/transactions-screen"

export const metadata = {
  title: "Transactions",
}

export default function TransactionsPage() {
  return (
    <Suspense fallback={<Text color="fg.muted">Loading transactions</Text>}>
      <AdminGate>
        <TransactionsScreen />
      </AdminGate>
    </Suspense>
  )
}
