import { Text } from "@chakra-ui/react"
import { Suspense } from "react"
import { TransactionsScreen } from "@/features/billing/transactions-screen"

export const metadata = {
  title: "Transactions",
}

export default function TransactionsPage() {
  return (
    <Suspense fallback={<Text color="fg.muted">Loading transactions</Text>}>
      <TransactionsScreen />
    </Suspense>
  )
}
