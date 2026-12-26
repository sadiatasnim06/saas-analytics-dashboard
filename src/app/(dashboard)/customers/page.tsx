import { Text } from "@chakra-ui/react"
import { Suspense } from "react"
import { AdminGate } from "@/components/layout/admin-gate"
import { CustomersScreen } from "@/features/customers/customers-screen"

export const metadata = {
  title: "Customers",
}

export default function CustomersPage() {
  return (
    <Suspense fallback={<Text color="fg.muted">Loading customers</Text>}>
      <AdminGate>
        <CustomersScreen />
      </AdminGate>
    </Suspense>
  )
}
