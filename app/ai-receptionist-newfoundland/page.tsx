import type { Metadata } from "next"
import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"

const path = "/ai-receptionist-newfoundland"
const title = "AI Receptionist for Newfoundland Businesses | Atlantic Automations"
const description = "Custom AI phone receptionists for Newfoundland businesses. Answer missed and after-hours calls, capture inquiries, and hand calls to your team."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website" },
  twitter: { title, description, card: "summary_large_image" },
}

export default function AiReceptionistNewfoundland() {
  return (
    <>
      <main className="mx-auto max-w-3xl px-5 py-12 sm:py-20">
        <Link href="/ai-solutions-newfoundland" className="text-sm font-semibold underline underline-offset-4">AI solutions in Newfoundland</Link>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">AI receptionist for Newfoundland businesses</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Give callers an answer when your team is on a job, helping another customer, or closed for the day. Atlantic Automations builds AI receptionists that answer routine questions, capture inquiries, and hand calls to your team based on your rules.
        </p>
        <Link href="/#contact" className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-accent px-6 py-3 font-semibold text-accent-foreground">Talk through your call flow</Link>
        <section className="mt-10 space-y-5" aria-labelledby="call-handling">
          <h2 id="call-handling" className="text-2xl font-semibold">How does it handle calls?</h2>
          <div><h3 className="font-semibold">What happens after hours?</h3><p className="mt-2 leading-relaxed">It can answer approved questions, take a message, and send your team the caller’s details for follow-up. You decide when it answers and how different requests are routed.</p></div>
          <div><h3 className="font-semibold">Can a caller reach a person?</h3><p className="mt-2 leading-relaxed">Yes. You set the transfer rules and who receives each type of call. If nobody is available, the receptionist can take a message and let the caller know what to expect.</p></div>
          <div><h3 className="font-semibold">What if it doesn’t know the answer?</h3><p className="mt-2 leading-relaxed">We define which questions it can answer and which requests need a person. Anything outside that scope can be routed to staff or logged for follow-up.</p></div>
          <div><h3 className="font-semibold">Can I keep my existing number?</h3><p className="mt-2 leading-relaxed">Often, yes. We check whether your phone provider supports forwarding calls and whether you want the receptionist to answer every call or only overflow and after-hours calls.</p></div>
        </section>
        <section className="mt-10 rounded-xl border border-border bg-secondary/40 p-5 sm:p-7">
          <h2 className="text-xl font-semibold">A real example</h2>
          <p className="mt-3 leading-relaxed">For Canadian Rack Technologies, we built an AI voice receptionist that answers calls, qualifies inquiries, and routes them to the right person.</p>
          <Link href="/about/noah-blanchard#episode-title" className="mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Hear Noah discuss AI disclosure and human handoffs on BayFM</Link>
        </section>
        <p className="mt-8">Need to respond to web inquiries too? <Link href="/services/lead-follow-up" className="font-semibold underline underline-offset-4">Explore lead follow-up automation</Link>.</p>
      </main>
      <SiteFooter />
    </>
  )
}
