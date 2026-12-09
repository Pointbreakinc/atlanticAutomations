import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getService, services } from '@/lib/services'

const siteUrl = 'https://www.atlanticautomations.ca'

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const service = getService((await params).slug)
  if (!service) return {}

  return {
    title: `${service.name} | Atlantic Automations`,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} | Atlantic Automations`,
      description: service.description,
      url: `${siteUrl}/services/${service.slug}`,
    },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug)
  if (!service) notFound()

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    url: `${siteUrl}/services/${service.slug}`,
    provider: { '@type': 'ProfessionalService', name: 'Atlantic Automations', url: siteUrl },
    areaServed: { '@type': 'Place', name: 'Atlantic Canada' },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
          <Link href="/" className="font-semibold">Atlantic Automations</Link>
          <Link href="/#contact" className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">Request a free call</Link>
        </div>
      </header>
      <main>
        <section className="mx-auto max-w-4xl px-5 py-14 sm:py-24">
          <Link href="/" className="text-sm font-semibold text-muted-foreground underline underline-offset-4">Back to home</Link>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-balance sm:text-6xl">{service.headline}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">{service.introduction}</p>
          <Link href="/#contact" className="mt-8 inline-flex min-h-11 items-center rounded-lg bg-accent px-6 py-3 font-semibold text-accent-foreground">Talk through your workflow</Link>
        </section>

        <section className="border-y border-border bg-secondary/40">
          <div className="mx-auto grid max-w-4xl gap-8 px-5 py-12 sm:grid-cols-2 sm:py-16">
            <div>
              <h2 className="text-2xl font-semibold">What the system can improve</h2>
              <ul className="mt-5 grid gap-3">
                {service.outcomes.map((outcome) => <li key={outcome} className="rounded-lg border border-border bg-card p-4">{outcome}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl bg-accent p-6 text-accent-foreground sm:p-8">
              <h2 className="text-2xl font-semibold">Built around the real workflow</h2>
              <p className="mt-4 leading-relaxed opacity-90">{service.proof}</p>
              {service.slug === 'booking-automation' && (
                <Link href="/case-studies/rocky-brook-acres" className="mt-4 inline-flex font-semibold underline underline-offset-4">
                  Read the Rocky Brook Acres case study
                </Link>
              )}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-5 py-14 sm:py-20">
          <h2 className="text-2xl font-semibold">Questions about {service.name.toLowerCase()}</h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {service.questions.map(({ question, answer }) => (
              <details key={question} className="py-5">
                <summary className="cursor-pointer font-semibold">{question}</summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 rounded-2xl border border-border bg-card p-6 text-center sm:p-10">
            <h2 className="text-2xl font-semibold">Find the first workflow worth automating</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Start with a free 30-minute consultation. We will review the current process and identify the clearest opportunity.</p>
            <Link href="/#contact" className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-accent px-6 py-3 font-semibold text-accent-foreground">Request a free call</Link>
          </div>
        </section>
      </main>
    </>
  )
}
