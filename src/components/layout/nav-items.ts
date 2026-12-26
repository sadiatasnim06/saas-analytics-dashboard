import { canViewNamedRecords } from "../../features/auth/access"
import type { Role } from "../../features/auth/types"

export const navItems = [
  { href: "/", label: "Overview", adminOnly: false },
  { href: "/analytics", label: "Analytics", adminOnly: false },
  { href: "/customers", label: "Customers", adminOnly: true },
  { href: "/subscriptions", label: "Subscriptions", adminOnly: true },
  { href: "/transactions", label: "Transactions", adminOnly: true },
] as const

export const sidebarWidth = "15rem"

export function visibleNavItems(role: Role) {
  return navItems.filter((item) => !item.adminOnly || canViewNamedRecords(role))
}

export function isNavItemActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/"
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}
