"use client"

import { Link, Stack } from "@chakra-ui/react"
import NextLink from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { Suspense } from "react"
import { isNavItemActive, visibleNavItems } from "@/components/layout/nav-items"
import type { Role } from "@/features/auth/types"

export function NavLinks({ role, onNavigate }: { role: Role; onNavigate?: () => void }) {
  return (
    <Suspense fallback={<NavLinkList role={role} pathname="" onNavigate={onNavigate} />}>
      <ActiveNavLinks role={role} onNavigate={onNavigate} />
    </Suspense>
  )
}

function ActiveNavLinks({ role, onNavigate }: { role: Role; onNavigate?: () => void }) {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  return (
    <NavLinkList
      role={role}
      pathname={pathname}
      search={searchParams.toString()}
      onNavigate={onNavigate}
    />
  )
}

function NavLinkList({
  role,
  pathname,
  search = "",
  onNavigate,
}: {
  role: Role
  pathname: string
  search?: string
  onNavigate?: () => void
}) {
  return (
    <Stack asChild gap="1">
      <nav aria-label="Main">
        {visibleNavItems(role).map((item) => {
          const isActive = isNavItemActive(pathname, item.href)

          return (
            <Link
              key={item.href}
              asChild
              display="block"
              px="3"
              py="2"
              rounded="l2"
              fontWeight={isActive ? "semibold" : "medium"}
              bg={isActive ? "bg.muted" : "transparent"}
              _hover={{ bg: "bg.muted", textDecoration: "none" }}
            >
              <NextLink
                href={hrefWithScope(item.href, search)}
                aria-current={isActive ? "page" : undefined}
                onClick={onNavigate}
              >
                {item.label}
              </NextLink>
            </Link>
          )
        })}
      </nav>
    </Stack>
  )
}

function hrefWithScope(href: string, search: string) {
  const params = new URLSearchParams(search)
  const kept = new URLSearchParams()
  for (const key of ["from", "to", "period", "plan"]) {
    const value = params.get(key)
    if (value) {
      kept.set(key, value)
    }
  }
  const query = kept.toString()
  return query ? `${href}?${query}` : href
}
