import Image from "next/image"
import type { CaseStudiesContent } from "@/lib/content"

export function CaseStudies({ content }: { content: CaseStudiesContent }) {
  const completedProjects = content.items.filter(
    (item) => item.result.trim() && item.business.trim().toLowerCase() !== "more coming soon",
  )

  return (
    <section id="work" className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
      <h2 className="font-sans text-2xl font-semibold tracking-tight text-foreground text-balance sm:text-3xl">
        {content.heading}
      </h2>
      <div className="mt-7 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6">
        {completedProjects.map((item, i) => (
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
                sizes="(min-width: 640px) 50vw, 100vw"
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
      <div className="mt-8 text-center sm:mt-10">
        <a
          href="#contact"
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-6 py-3 font-semibold text-accent-foreground transition-opacity hover:opacity-90"
        >
          Talk through your workflow
        </a>
      </div>
    </section>
  )
}
