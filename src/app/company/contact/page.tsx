import { ContactForm } from "@/components/contact/ContactForm"

export const metadata = {
  title: "Correspondence",
  description: "Direct correspondence with Wilburn Pacific Company.",
  alternates: { canonical: "/company/contact" },
}

export default function ContactPage() {
  return (
    <div className="dark-section min-h-[82vh] py-20 md:py-28">
      <div className="container mx-auto max-w-5xl px-6 md:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left column: understated header */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-primary mb-3">
                Correspondence
              </p>
              <h1 className="font-mono text-2xl sm:text-3xl tracking-[0.14em] uppercase text-dark-heading">
                Inquiries
              </h1>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-dark-muted">
              For publisher correspondence, licensing inquiries, private beta invitations, or institutional matters, transmit a message below.
            </p>

            <div className="border-t border-dark-border pt-8 space-y-6 font-mono text-xs tracking-[0.18em] uppercase">
              <div>
                <p className="text-primary mb-1.5">Headquarters</p>
                <p className="text-dark-muted leading-relaxed">
                  Walla Walla, Washington
                  <br />
                  United States
                </p>
              </div>
            </div>
          </div>

          {/* Right column: form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}
