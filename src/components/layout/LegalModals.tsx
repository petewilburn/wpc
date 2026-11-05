"use client"

import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export function LegalModals({
  isOpen,
  setIsOpen,
  type
}: {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  type: 'privacy' | 'terms' | 'disclaimer' | null
}) {
  const content = {
    privacy: {
      title: "Privacy Policy",
      body: (
        <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Wilburn Pacific Company</p>
          <h3 className="text-foreground font-semibold">1. Information We Collect</h3>
          <p>
            We collect only the information you voluntarily submit through our correspondence form, such as your name, email address, organization, and message content, along with minimal aggregate operational telemetry.
          </p>
          <h3 className="text-foreground font-semibold">2. How We Use Information</h3>
          <p>
            We use submitted correspondence solely to evaluate and respond to inquiries and to operate our published software properties. We do not sell, rent, or broker personal information to third parties.
          </p>
          <h3 className="text-foreground font-semibold">3. Published Software Properties</h3>
          <p>
            Each software system and property published by Wilburn Pacific Company maintains its own dedicated privacy documentation and architecture controls on its respective domain.
          </p>
        </div>
      )
    },
    terms: {
      title: "Terms of Service",
      body: (
        <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Wilburn Pacific Company</p>
          <h3 className="text-foreground font-semibold">1. Acceptance</h3>
          <p>
            By accessing this website, you agree to these terms. Individual software releases published by Wilburn Pacific Company are governed by the license agreements accompanying each distribution.
          </p>
          <h3 className="text-foreground font-semibold">2. Intellectual Property</h3>
          <p>
            All trademarks, emblems, software architectures, and published materials on this site are the property of Wilburn Pacific Company and are protected by applicable intellectual property laws.
          </p>
          <h3 className="text-foreground font-semibold">3. Limitation of Liability</h3>
          <p>
            This website is provided &quot;as is&quot; without warranties of any kind. Wilburn Pacific Company shall not be liable for any indirect, incidental, or consequential damages arising from your use of this website.
          </p>
        </div>
      )
    },
    disclaimer: {
      title: "Publisher Notice",
      body: (
        <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Wilburn Pacific Company</p>
          <p>
            Wilburn Pacific Company is an independent software publishing and applied technology company headquartered in Walla Walla, Washington.
          </p>
          <p>
            Product availability, beta invitations, cryptographic release attestations, and licensing terms are published directly on each system&apos;s respective domain.
          </p>
        </div>
      )
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-xl max-h-[80vh] overflow-y-auto border-border bg-card text-card-foreground">
        {type && (
          <>
            <DialogHeader>
              <DialogTitle className="font-mono text-base uppercase tracking-widest text-foreground">
                {content[type].title}
              </DialogTitle>
            </DialogHeader>
            <div className="mt-4">
              {content[type].body}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
