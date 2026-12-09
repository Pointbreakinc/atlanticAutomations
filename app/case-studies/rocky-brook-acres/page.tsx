import type { Metadata } from "next"
import Link from "next/link"

const path = "/case-studies/rocky-brook-acres"
const title = "Rocky Brook Acres Direct Booking Case Study | Atlantic Automations"
const description = "How a Cormack, Newfoundland accommodation operator connected direct bookings, Clover payments and reservation calendars."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
  twitter: { card: "summary_large_image", title, description },
}

export default function RockyBrookAcresCaseStudy() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12 sm:py-20">
      <Link href="/services/booking-automation" className="text-sm font-semibold underline underline-offset-4">Booking automation</Link>
      <article className="mt-6">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Direct booking for Rocky Brook Acres</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Rocky Brook Acres operates three properties in Cormack, Newfoundland and Labrador. We built a direct booking website that connects guest reservations, Clover payments and the calendars staff use to manage availability.
        </p>
        <section className="mt-9">
          <h2 className="text-2xl font-semibold">What did the property need?</h2>
          <p className="mt-3 leading-relaxed">Guests needed one place to start a direct reservation for War Bride Suites, The Church or The Farmhouse. Staff needed to manage those bookings alongside reservations from other channels and keep track of arrivals.</p>
        </section>
        <section className="mt-9">
          <h2 className="text-2xl font-semibold">How does the booking system work?</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-relaxed">
            <li>Guests choose a property and dates on the direct booking website.</li>
            <li>Clover handles card payments on the direct booking flow.</li>
            <li>Beds24 provides a central reservation calendar and connects availability with supported booking channels.</li>
            <li>Staff can review reservations and use an arrival sheet to prepare for check-ins.</li>
          </ol>
        </section>
        <section className="mt-9">
          <h2 className="text-2xl font-semibold">Can another property use the same approach?</h2>
          <p className="mt-3 leading-relaxed">Yes. The setup depends on which booking channels, property management software and payment provider you use. We review each connection and confirm which data should sync before designing the booking flow.</p>
        </section>
      </article>
      <Link href="/#contact" className="mt-9 inline-flex min-h-11 items-center rounded-lg bg-accent px-6 py-3 font-semibold text-accent-foreground">Talk through your booking setup</Link>
    </main>
  )
}
