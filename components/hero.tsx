import type { HeroContent } from "@/lib/content"

export function Hero({ content }: { content: HeroContent }) {
  return (
    <section id="top" className="mx-auto max-w-3xl px-5 pt-14 pb-12 text-center sm:pt-28 sm:pb-16">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent sm:mb-4 sm:text-sm">
        {content.eyebrow}
      </p>
      <h1 className="font-sans text-[2.25rem] font-semibold leading-[1.08] tracking-tight text-foreground text-balance sm:text-5xl">
        {content.headline}
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:mt-5 sm:text-lg">
        {content.subheadline}
      </p>
      <a
        href="#contact"
        className="mt-7 inline-flex w-full items-center justify-center rounded-lg bg-accent px-6 py-3.5 font-sans text-base font-semibold text-accent-foreground transition-opacity hover:opacity-90 sm:mt-8 sm:w-auto"
      >
        {content.ctaLabel}
      </a>
      <a href="#case-studies" className="mt-2 inline-flex min-h-11 items-center justify-center px-5 text-sm font-semibold underline underline-offset-4 sm:ml-3">
        See client projects
      </a>
    </section>
  )
}
