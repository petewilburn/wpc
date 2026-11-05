"use client"

import Link from "next/link"
import { navigation } from "@/data/navigation"

export function MobileNav() {
  return (
    <nav className="flex items-center gap-5" aria-label="Mobile navigation">
      {navigation.links.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="font-mono text-xs tracking-[0.2em] uppercase text-dark-muted transition-colors hover:text-primary"
        >
          {item.title}
        </Link>
      ))}
    </nav>
  )
}
