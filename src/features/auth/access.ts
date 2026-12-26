import type { Role } from "./types"

export function canViewNamedRecords(role: Role) {
  return role === "ADMIN"
}
