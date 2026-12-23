import { Text } from "@chakra-ui/react"
import { Suspense } from "react"
import { CustomersScreen } from "@/features/customers/customers-screen"

export const metadata = {
  title: "Customers",
}

export default function CustomersPage() {
  return (
    <Suspense fallback={<Text color="fg.muted">Loading customers</Text>}>
      <CustomersScreen />
    </Suspense>
  )
}
