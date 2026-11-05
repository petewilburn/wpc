import Link from "next/link"
import { navigation } from "@/data/navigation"

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-dark-border bg-dark-bg/85 backdrop-blur-md">
      <div className="container mx-auto flex h-20 max-w-5xl items-center justify-between px-6 md:px-8">
        <Link href="/" className="group flex items-center gap-3.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.svg"
            alt="Wilburn Pacific Company"
            className="h-9 w-auto transition-opacity duration-300 group-hover:opacity-85"
          />
          <span className="font-mono text-xs tracking-[0.28em] uppercase text-dark-fg transition-colors group-hover:text-primary">
            Wilburn Pacific
          </span>
        </Link>

        <nav className="flex items-center gap-6 sm:gap-8" aria-label="Main navigation">
          {navigation.links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-xs tracking-[0.22em] uppercase text-dark-muted transition-colors hover:text-primary"
            >
              {item.title}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
