const services = [
  { name: "Lead follow-up", description: "Respond to new inquiries and follow up with prospects so your team knows who is ready for a conversation." },
  { name: "Guest bookings", description: "Connect reservations, availability and guest communications so your team can manage stays in one workflow." },
  { name: "Job costing and invoicing", description: "Roll up job costs and use the same information to prepare invoices with less repetitive data entry." },
]

export function Services() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Custom business automation",
    provider: { "@type": "Organization", name: "Atlantic Automations" },
    areaServed: { "@type": "Place", name: "Atlantic Canada" },
    serviceType: services.map(({ name }) => name),
  }

  return (
    <section aria-labelledby="services-heading" className="border-y border-border bg-secondary/40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        <h2 id="services-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">What can Atlantic Automations build for your business?</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {services.map(({ name, description }) => (
            <div key={name} className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-semibold">{name}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
