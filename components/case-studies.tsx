import Image from "next/image"
import type { CaseStudiesContent } from "@/lib/content"

export function CaseStudies({ content }: { content: CaseStudiesContent }) {
  return (
    <section id="work" className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
      <h2 className="font-sans text-2xl font-semibold tracking-tight text-foreground text-balance sm:text-3xl">
        {content.heading}
      </h2>
      <div className="mt-7 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {content.items.map((item, i) => (
          <article
            key={`${item.business}-${i}`}
            className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
          >
            <div className="relative aspect-[16/10] sm:aspect-[4/3]">
              <Image
                src={item.image || "/placeholder.svg"}
                alt={`Work delivered for ${item.business}`}
                fill
                className="object-cover"
                sizes="(min-width: 640px) 30vw, 100vw"
              />
            </div>
            <div className="p-4 sm:p-5">
              <p className="font-sans font-semibold text-foreground">{item.business}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground text-pretty sm:mt-2">
                {item.result}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
