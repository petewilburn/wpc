"use client"

import * as React from "react"
import Link from "next/link"
import { publishedSystems } from "@/data/navigation"
import { LegalModals } from "./LegalModals"

export function Footer() {
  const [modalType, setModalType] = React.useState<'privacy' | 'terms' | 'disclaimer' | null>(null)
  const [isModalOpen, setIsModalOpen] = React.useState(false)

  const openModal = (type: 'privacy' | 'terms' | 'disclaimer') => {
    setModalType(type)
    setIsModalOpen(true)
  }

  return (
    <footer className="dark-section border-t border-dark-border py-14">
      <div className="container mx-auto max-w-5xl px-6 md:px-8">
        <div className="flex flex-col justify-between gap-10 pb-12 md:flex-row md:items-end">
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="Wilburn Pacific Company" className="h-8 w-auto" />
              <div className="flex flex-col">
                <span className="font-mono text-xs tracking-[0.28em] uppercase text-dark-fg">
                  Wilburn Pacific Company
                </span>
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-dark-muted mt-1">
                  Research, Engineering &amp; Technology
                </span>
              </div>
            </div>
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-dark-muted">
              Walla Walla, Washington
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-xs tracking-[0.2em] uppercase">
            {publishedSystems.map((sys) => (
              <a
                key={sys.name}
                href={sys.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-muted transition-colors hover:text-primary"
              >
                {sys.domain}
              </a>
            ))}
            <Link
              href="/company/contact"
              className="text-dark-muted transition-colors hover:text-primary"
            >
              Inquiries
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-dark-border pt-8 font-mono text-[11px] tracking-[0.16em] uppercase text-dark-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Wilburn Pacific Company. All rights reserved.</p>
          <div className="flex flex-wrap gap-6">
            <button
              onClick={() => openModal('privacy')}
              className="uppercase tracking-[0.16em] transition-colors hover:text-primary"
            >
              Privacy
            </button>
            <button
              onClick={() => openModal('terms')}
              className="uppercase tracking-[0.16em] transition-colors hover:text-primary"
            >
              Terms
            </button>
            <button
              onClick={() => openModal('disclaimer')}
              className="uppercase tracking-[0.16em] transition-colors hover:text-primary"
            >
              Notice
            </button>
          </div>
        </div>
      </div>

      <LegalModals isOpen={isModalOpen} setIsOpen={setIsModalOpen} type={modalType} />
    </footer>
  )
}
