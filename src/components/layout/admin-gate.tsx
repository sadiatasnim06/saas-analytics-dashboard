import { redirect } from "next/navigation"
import type { ReactNode } from "react"
import { canViewNamedRecords } from "@/features/auth/access"
import { getCurrentUser } from "@/server/auth/session"
import { AccessDenied } from "./access-denied"

export async function AdminGate({ children }: { children: ReactNode }) {
  const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
  }
  if (!canViewNamedRecords(user.role)) {
    return <AccessDenied />
  }
  return children
}
