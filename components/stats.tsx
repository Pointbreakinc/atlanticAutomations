import type { StatsContent } from "@/lib/content"

export function Stats({ content }: { content: StatsContent }) {
  return (
    <section className="border-y border-border bg-secondary/50">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-20">
        <div className="grid grid-cols-2 gap-6 sm:gap-10 md:grid-cols-4">
          {content.items.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-3xl font-semibold tracking-tight text-accent sm:text-4xl md:text-5xl">
                {stat.value}
              </p>
              <p className="mx-auto mt-2 max-w-40 text-xs leading-relaxed text-muted-foreground text-pretty sm:mt-3 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
