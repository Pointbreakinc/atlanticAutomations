import type { Metadata } from "next"
import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"

const path = "/ai-solutions-newfoundland"
const title = "AI Automation in Newfoundland | Atlantic Automations"
const description = "Atlantic Automations builds AI receptionists, lead follow-up, booking systems and custom workflows for businesses in Newfoundland and Labrador."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website" },
  twitter: { title, description, card: "summary_large_image" },
}

export default function NewfoundlandAiSolutions() {
  return (
    <>
      <main className="mx-auto max-w-3xl px-5 py-12 sm:py-20">
        <Link href="/" className="text-sm font-semibold underline underline-offset-4">Atlantic Automations</Link>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">AI automation for businesses in Newfoundland and Labrador</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Atlantic Automations builds custom AI automations for businesses in Newfoundland and Labrador. From Western Newfoundland, we help teams answer missed calls, follow up with leads, manage bookings, and cut repetitive office work.
        </p>
        <Link href="/#contact" className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-accent px-6 py-3 font-semibold text-accent-foreground">Request a free consultation</Link>
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">What can we automate?</h2>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            <li className="py-4"><Link className="font-semibold underline underline-offset-4" href="/ai-receptionist-newfoundland">AI receptionist</Link><p className="mt-1 text-muted-foreground">Answer inbound calls, capture inquiries, and transfer calls to your team.</p></li>
            <li className="py-4"><Link className="font-semibold underline underline-offset-4" href="/services/lead-follow-up">Lead follow-up</Link><p className="mt-1 text-muted-foreground">Respond to new inquiries and route requests to the right person.</p></li>
            <li className="py-4"><Link className="font-semibold underline underline-offset-4" href="/services/booking-automation">Booking automation</Link><p className="mt-1 text-muted-foreground">Connect direct reservations with payments and availability for properties and hospitality teams.</p></li>
            <li className="py-4"><Link className="font-semibold underline underline-offset-4" href="/services/job-costing-invoicing">Job costing and invoicing</Link><p className="mt-1 text-muted-foreground">Carry job details into cost calculations and invoices so staff enter the same information fewer times.</p></li>
          </ul>
        </section>
        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Examples from Western Newfoundland</h2>
          <p className="mt-3 leading-relaxed">In Cormack, we built a direct booking system for Rocky Brook Acres. In Deer Lake, we built tools for RE/MAX Realty Professionals to support listing descriptions, comparative market analysis and document compliance.</p>
          <Link href="/about/noah-blanchard#episode-title" className="mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Hear Noah Blanchard talk about local business automation on BayFM</Link>
        </section>
        <section className="mt-10 space-y-5">
          <h2 className="text-2xl font-semibold">Questions before you get started</h2>
          <div><h3 className="font-semibold">What is AI automation for a small business?</h3><p className="mt-2 leading-relaxed">AI automation connects tools such as your phone system, website forms, and CRM to handle routine work. For example, an AI receptionist can answer an after-hours call, collect the reason for calling, and send it to the right person for follow-up.</p></div>
          <div>
            <h3 className="font-semibold">What should a small business automate first?</h3>
            <p className="mt-2 leading-relaxed">Start with a repeated task that has a clear cost. If requests sit unanswered while your team is on a job, faster lead follow-up may be a better first project than automating the whole office.</p>
            <Link href="/guides/what-to-automate-first" className="mt-1 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
              Use the seven-day checklist to pick your first automation
            </Link>
          </div>
          <div><h3 className="font-semibold">Can you connect to the software we already use?</h3><p className="mt-2 leading-relaxed">Often, yes. We check what your tools can share, what needs staff approval, and which steps can run automatically before recommending a setup.</p></div>
          <div><h3 className="font-semibold">Do you work outside Newfoundland?</h3><p className="mt-2 leading-relaxed">Yes. Atlantic Automations works with businesses across Atlantic Canada.</p></div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
