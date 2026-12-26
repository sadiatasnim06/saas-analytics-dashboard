import { Text } from "@chakra-ui/react"
import { Suspense } from "react"
import { AdminGate } from "@/components/layout/admin-gate"
import { CustomerProfileScreen } from "@/features/customers/customer-profile-screen"

export const metadata = {
  title: "Customer",
}

export default function CustomerPage({
  params,
}: PageProps<"/customers/[id]">) {
  return (
    <Suspense fallback={<Text color="fg.muted">Loading customer</Text>}>
      <AdminGate>
        <CustomerProfileLoader params={params} />
      </AdminGate>
    </Suspense>
  )
}

async function CustomerProfileLoader({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <CustomerProfileScreen id={id} />
}
