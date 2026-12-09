import Link from "next/link"
import { services } from "@/lib/services"

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-7 text-center sm:px-6 sm:py-8">
        <p className="max-w-xl text-sm text-muted-foreground">Atlantic Automations builds custom AI and business automation systems from Western Newfoundland for businesses across Atlantic Canada.</p>
        <nav aria-label="Services" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
          <Link href="/ai-solutions-newfoundland" className="text-muted-foreground hover:text-foreground">AI solutions in Newfoundland</Link>
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`} className="text-muted-foreground hover:text-foreground">
              {service.name}
            </Link>
          ))}
        </nav>
        <Link href="/about/noah-blanchard" className="text-sm font-semibold underline underline-offset-4">
          Listen to Noah Blanchard on BayFM
        </Link>
        <p className="text-sm text-muted-foreground">
          {"© "}
          {new Date().getFullYear()} Atlantic Automations
        </p>
        <Link
          href="/admin"
          className="text-xs text-muted-foreground/70 underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          Admin
        </Link>
      </div>
    </footer>
  )
}
