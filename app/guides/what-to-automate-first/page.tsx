import type { Metadata } from "next"
import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"

const siteUrl = "https://www.atlanticautomations.ca"
const path = "/guides/what-to-automate-first"
const headline = "What should a small business automate first?"
const title = `${headline} | Atlantic Automations`
const description = "A seven-day checklist for Newfoundland and Labrador businesses deciding what to automate first, with examples for missed calls, lead follow-up, and invoicing."

const articleData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline,
  description,
  url: `${siteUrl}${path}`,
  mainEntityOfPage: `${siteUrl}${path}`,
  author: {
    "@type": "Organization",
    "@id": `${siteUrl}/#business`,
    name: "Atlantic Automations",
    url: siteUrl,
  },
  publisher: { "@id": `${siteUrl}/#business` },
}

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "article" },
  twitter: { title, description, card: "summary_large_image" },
}

export default function WhatToAutomateFirstPage() {
  return (
    <>
      <main className="mx-auto max-w-3xl px-5 py-12 sm:py-20">
        <Link href="/ai-solutions-newfoundland" className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">
          AI automation in Newfoundland and Labrador
        </Link>
        <article>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData).replace(/</g, "\\u003c") }}
          />
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{headline}</h1>
          <p className="mt-4 text-sm font-medium text-muted-foreground">By Atlantic Automations</p>
          <p className="mt-5 text-lg leading-relaxed">
            Start with a task that comes up every week, follows predictable steps, and causes a delay or takes up staff time. Automate one step with a clear handoff to your team. If inquiries pile up while you’re on a job, start by acknowledging the inquiry and assigning it to someone who can reply.
          </p>

          <section className="mt-10">
            <h2 className="text-2xl font-semibold">Track one task for seven days</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-6 leading-relaxed">
              <li><strong>Record when it happens.</strong> Note what started the task, who handled it, and the tools they opened.</li>
              <li><strong>Measure the delay and the effort.</strong> For inquiries, write down when each request arrived, when a customer first got a reply, and how many minutes your team spent on it.</li>
              <li><strong>Mark where staff need to step in.</strong> Pick a person to receive urgent requests, unusual cases, and anything that needs a quote or approval.</li>
              <li><strong>Test one change.</strong> Keep tracking the same numbers. Check that staff received the handoffs before you add more steps to the automation.</li>
            </ol>
            <div className="mt-5 rounded-xl border border-border bg-card p-5">
              <h3 className="font-semibold">Example from a week of website inquiries</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Say 15 inquiries take four minutes each to log and acknowledge. That’s 60 minutes of staff work before any changes. Try logging the inquiry and sending a receipt automatically. Then measure how quickly prospects hear back from a person and how much staff time the new process takes.
              </p>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-semibold">Three workflows to look at first</h2>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              <li className="py-4">
                <Link href="/ai-receptionist-newfoundland" className="font-semibold underline underline-offset-4">Missed or after-hours calls</Link>
                <p className="mt-1 leading-relaxed text-muted-foreground">Have an AI receptionist identify itself, take the caller’s name and reason for calling, and route anything that needs help to your team.</p>
              </li>
              <li className="py-4">
                <Link href="/services/lead-follow-up" className="font-semibold underline underline-offset-4">Slow replies to new leads</Link>
                <p className="mt-1 leading-relaxed text-muted-foreground">Confirm that the request came in, send the details to one person, and set a reminder if it still needs a reply.</p>
              </li>
              <li className="py-4">
                <Link href="/services/job-costing-invoicing" className="font-semibold underline underline-offset-4">Typing job details twice</Link>
                <p className="mt-1 leading-relaxed text-muted-foreground">Carry approved job details into a draft invoice and give staff a chance to check prices before sending it.</p>
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-semibold">Hear the example on BayFM</h2>
            <p className="mt-3 leading-relaxed">
              In the November 27, 2026 episode of <em>Rising Voices</em>, Noah Blanchard talks about what happens when a website lead arrives while the team is busy. Jump to 5:18 for the lead example or 6:40 for his advice on telling callers they’re speaking with AI.
            </p>
            <Link href="/about/noah-blanchard#episode-title" className="mt-2 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
              Listen to Noah Blanchard on 100.1 BayFM
            </Link>
          </section>

          <Link href="/#contact" className="mt-8 inline-flex min-h-11 items-center rounded-lg bg-accent px-6 py-3 font-semibold text-accent-foreground">
            Discuss your first automation
          </Link>
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
