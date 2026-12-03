import Image from "next/image"
import type { NavContent } from "@/lib/content"

export function SiteNav({ content }: { content: NavContent }) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-5">
        <a href="#top" className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <Image
            src={content.logoUrl || "/placeholder.svg"}
            alt={`${content.name} logo`}
            width={36}
            height={36}
            priority
            className="h-8 w-8 shrink-0 sm:h-9 sm:w-9"
          />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-sans text-base font-semibold tracking-tight text-foreground sm:text-lg">
              {content.name}
            </span>
            <span className="mt-0.5 hidden text-[11px] font-medium tracking-wide text-muted-foreground sm:block">
              {content.tagline}
            </span>
          </span>
        </a>
        <a
          href="#contact"
          className="shrink-0 rounded-lg bg-accent px-3.5 py-2 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 sm:px-4"
        >
          {content.ctaLabel}
        </a>
      </div>
    </header>
  )
}
