import type { ProcessContent } from "@/lib/content"

export function Process({ content }: { content: ProcessContent }) {
  return (
    <section id="process" className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
      <h2 className="font-sans text-2xl font-semibold tracking-tight text-foreground text-balance sm:text-3xl">
        {content.heading}
      </h2>

      <ol className="mt-6 grid gap-3 sm:mt-8">
        {content.steps.map((step, i) => (
          <li
            key={step}
            className="flex items-center gap-3 rounded-xl border border-border bg-card p-3.5 shadow-sm sm:gap-4 sm:p-4"
          >
            <span
              aria-hidden
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent font-sans text-sm font-semibold text-accent-foreground sm:h-9 sm:w-9"
            >
              {i + 1}
            </span>
            <span className="text-[15px] leading-relaxed text-foreground text-pretty sm:text-base">{step}</span>
          </li>
        ))}
      </ol>

      <div className="mt-6 rounded-2xl bg-accent px-5 py-7 text-center sm:mt-8 sm:px-10 sm:py-8">
        <p className="mx-auto max-w-2xl font-sans text-lg font-semibold leading-snug text-accent-foreground text-balance sm:text-2xl">
          {content.guarantee}
        </p>
      </div>
    </section>
  )
}
