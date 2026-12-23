import Link from "next/link"
import { services } from "@/lib/services"

export function Services() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Custom business automation",
    provider: { "@id": "https://www.atlanticautomations.ca/#business" },
    areaServed: { "@type": "Place", name: "Atlantic Canada" },
    serviceType: services.map(({ name }) => name),
  }

  return (
    <section aria-labelledby="services-heading" className="border-y border-border bg-secondary/40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        <h2 id="services-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">What can Atlantic Automations build for your business?</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
          We build custom systems in Western Newfoundland and serve businesses across Atlantic Canada.{" "}
          <Link href="/ai-solutions-newfoundland" className="font-semibold text-accent underline underline-offset-4">
            Explore AI automation for Newfoundland businesses
          </Link>.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {services.map(({ slug, name, description }) => (
            <div key={name} className="flex flex-col rounded-xl border border-border bg-card p-5">
              <h3 className="font-semibold">{name}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{description}</p>
              <Link href={`/services/${slug}`} className="mt-4 font-semibold text-accent underline underline-offset-4">
                Explore this service
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
