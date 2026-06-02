import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CTASection } from "@/components/shared/CTASection"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { ShieldCheck, Gavel, ScrollText, Wallet, ArrowRight } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Verdict — self-healing tests you can trust",
  description:
    "Verdict is an open-source test-repair platform: it fixes your broken tests, judges its own work, and hands you a vetted fix to approve. It never commits code on your behalf.",
  alternates: { canonical: "/products/verdict" },
}

const STEPS = [
  {
    title: "A test fails.",
    description: "Verdict ingests the failing CI run.",
  },
  {
    title: "It diagnoses & proposes a fix.",
    description: "It gathers context and generates a candidate patch.",
  },
  {
    title: "It verifies & judges.",
    description:
      "The patch is re-run in a sandbox, and an LLM Judge scores its quality — not just whether it's green.",
  },
  {
    title: "You decide.",
    description:
      "The diagnosed failure, the diff, and the verdict are surfaced for review. You accept, reject, or edit. Verdict never commits.",
  },
]

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Trustworthy by design.",
    body: "Verdict never auto-commits or merges. It proposes; you decide.",
  },
  {
    icon: Gavel,
    title: "Judged, not just green.",
    body: "A passing patch isn't automatically a good one — Verdict scores each fix's quality and shows its reasoning.",
  },
  {
    icon: ScrollText,
    title: "Auditable & self-hostable.",
    body: "Every fix is on the record, and you can run Verdict on your own infrastructure — your code stays with you.",
  },
  {
    icon: Wallet,
    title: "Cost-transparent.",
    body: "Verdict runs on multiple LLM backends and shows what each fix costs.",
  },
]

export default function VerdictPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="dark-section pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-dark-heading mb-6">
            Self-healing tests you can trust.
          </h1>
          <p className="text-xl md:text-2xl text-dark-muted max-w-3xl mx-auto leading-relaxed mb-10">
            Verdict fixes your broken tests, judges its own work, and hands you a vetted fix to approve — it never commits code on your behalf.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* TODO: replace with the OSS repo URL once published (DD.6) */}
            <Link href="#">
              <Button
                size="lg"
                className="h-14 px-8 text-lg bg-primary text-primary-foreground hover:bg-dark-hover-bg hover:text-dark-fg border border-transparent hover:border-primary transition-all duration-200"
              >
                View on GitHub
              </Button>
            </Link>
            <Link href="#how-it-works">
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 text-lg border-dark-border text-dark-heading hover:bg-dark-hover-bg hover:text-dark-heading bg-transparent"
              >
                How it works
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* What it is + How it works */}
      <section id="how-it-works" className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <SectionHeading title="What it is" />
          <p className="text-lg text-muted-foreground leading-relaxed mb-20 max-w-3xl">
            Broken and flaky tests cost engineering teams hours every week — usually for mechanical reasons like a renamed selector or a drifted fixture. Verdict automates the tedious middle of fixing them: when a test fails, it diagnoses the failure, proposes a patch, verifies it in a sandbox against your real suite, and scores the fix&apos;s quality with an LLM judge. You get a diagnosed failure, a proposed diff, and a verdict — and you decide.
          </p>

          <SectionHeading title="How it works" />
          <div className="space-y-6 mt-12">
            {STEPS.map((step, idx) => (
              <div
                key={step.title}
                className="flex gap-6 items-start p-6 rounded-lg border border-border bg-card text-card-foreground shadow-sm"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold text-xl">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why it's different (4 pillars) */}
      <section className="py-24 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <SectionHeading title="Why it's different" align="center" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {PILLARS.map(({ icon: Icon, title, body }) => (
              <Card key={title} className="h-full">
                <CardContent className="p-6 flex flex-col gap-4">
                  <Icon className="w-10 h-10 text-primary" />
                  <h3 className="text-lg font-bold text-card-foreground">{title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Honest about accuracy */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
          <h2 className="sr-only">Honest about accuracy</h2>
          <p className="text-lg md:text-xl text-foreground leading-relaxed">
            Verdict produces a useful, reviewable fix roughly{" "}
            <strong className="font-semibold">70–80% of the time</strong> on our internal test corpus. We share that number plainly: it&apos;s an internal observation under known conditions, not a guarantee for every repository — generalization to other codebases is something we&apos;re still measuring. Verdict is designed for exactly this reality: it&apos;s a reviewer&apos;s assistant, so a weak or wrong patch is cheap to reject, and nothing is ever committed without you.
          </p>
        </div>
      </section>

      {/* Open source & self-hostable */}
      <section className="py-24 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
          <h2 className="sr-only">Open source and self-hostable</h2>
          <Badge
            variant="secondary"
            className="mb-6 bg-primary/10 text-primary hover:bg-primary/20 border-none"
          >
            Open Source
          </Badge>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Verdict is open source and self-hostable. Connect one repository via its GitHub App and your next broken test arrives already diagnosed, repaired, and judged — ready for review.
          </p>
          {/* TODO: replace with the OSS repo URL once published (DD.6) */}
          <Link href="#">
            <Button size="lg" className="h-12 px-6 bg-primary text-primary-foreground hover:bg-primary/80">
              View on GitHub <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Closing CTA */}
      {/* TODO: replace href with the docs URL once published */}
      <CTASection
        title="Self-host Verdict"
        subtitle="Run the open-source test-repair platform on your own infrastructure. Your code stays with you."
        buttonText="Read the docs"
        href="#"
      />
    </div>
  )
}
