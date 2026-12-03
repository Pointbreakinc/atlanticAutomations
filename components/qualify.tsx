import type { QualifyContent } from "@/lib/content"

export function Qualify({ content }: { content: QualifyContent }) {
  return (
    <section className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
      <h2 className="font-sans text-2xl font-semibold tracking-tight text-foreground text-balance sm:text-3xl">
        {content.heading}
      </h2>
      <ul className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2">
        {content.pains.map((p) => (
          <li
            key={p}
            className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-foreground shadow-sm"
          >
            <span aria-hidden className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent" />
            <span className="text-[15px] leading-relaxed sm:text-base">{p}</span>
          </li>
        ))}
      </ul>
      <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:mt-8 sm:text-lg">
        {content.closing}
      </p>
    </section>
  )
}
