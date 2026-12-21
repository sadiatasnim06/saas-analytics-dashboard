import { Text } from "@chakra-ui/react"
import { Suspense } from "react"
import { AnalyticsScreen } from "@/features/analytics/analytics-screen"

export const metadata = {
  title: "Analytics",
}

export default function AnalyticsPage() {
  return (
    <Suspense fallback={<Text color="fg.muted">Loading analytics</Text>}>
      <AnalyticsScreen />
    </Suspense>
  )
}
