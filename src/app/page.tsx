export const metadata = {
  alternates: { canonical: "/" },
}

export default function Home() {
  return (
    <div className="dark-section relative overflow-hidden">
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-[-12%] left-1/2 h-[640px] w-[960px] -translate-x-1/2 rounded-full bg-primary/[0.05] blur-[140px]" />
      </div>

      {/* Centerpiece Hero */}
      <section className="relative z-10 flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center px-6 py-24 md:px-8">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          {/* Kit 19 Gold on Navy Lockup */}
          <div className="mb-14 w-full max-w-[680px] px-2 sm:px-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-lockup.svg"
              alt="Wilburn Pacific Company: Research, Engineering & Technology"
              className="mx-auto h-auto w-full select-none"
            />
          </div>

          <div className="h-8 w-px bg-gradient-to-b from-primary/40 to-transparent mb-10" />

          <p className="max-w-xl text-base leading-relaxed text-dark-muted sm:text-lg font-light tracking-wide">
            An independent software publishing and applied research house.
            We design local-first instruments for autonomous work, deterministic verification, and sovereign computing.
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.24em] uppercase text-primary/80">
            <span>Software Publishing</span>
            <span className="text-dark-muted">·</span>
            <span>Applied Systems</span>
            <span className="text-dark-muted">·</span>
            <span>Walla Walla, WA</span>
          </div>
        </div>
      </section>
    </div>
  )
}
