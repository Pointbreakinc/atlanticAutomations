import type { Metadata } from "next"
import Link from "next/link"
import { InterviewPlayer } from "./interview-player"

const title = "Noah Blanchard on BayFM | Atlantic Automations"
const description = "Listen to Noah Blanchard on BayFM’s Rising Voices. Explore how small businesses can use AI for lead follow-up, keep a human handoff, and be upfront with customers."
const path = "/about/noah-blanchard"
const siteUrl = "https://www.atlanticautomations.ca"
const linkedinUrl = "https://ca.linkedin.com/in/foundernoahblanchard"
const bayfmArticleUrl = "https://www.bayfm.ca/2026/10/22/bayfms-rising-voices-explores-ai-with-noah-blanchard-who-started-his-business-two-years-ago-at-the-age-of-18-by-learning-it/"

const profileData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${siteUrl}${path}`,
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}${path}#noah-blanchard`,
    name: "Noah Blanchard",
    jobTitle: "Founder",
    worksFor: { "@id": `${siteUrl}/#business` },
    sameAs: [linkedinUrl],
  },
}

const chapters = [
  { seconds: 78, time: "1:18", title: "What is AI useful for?", summary: "Noah explains AI as a tool for speeding up work and discusses where business owners should keep doing their own thinking." },
  { seconds: 168, time: "2:48", title: "Where local businesses start with AI", summary: "Sarah and Noah discuss using AI to get a small business online and how to keep its own voice and visual identity." },
  { seconds: 318, time: "5:18", title: "Responding to leads while the team is busy", summary: "Noah walks through an example of a website or Facebook inquiry getting a fast response, with a route to a real person when needed." },
  { seconds: 400, time: "6:40", title: "Telling customers they’re speaking with AI", summary: "Noah explains why he recommends disclosing when a phone agent uses AI and how being upfront helps build trust." },
  { seconds: 500, time: "8:20", title: "Free tools for getting started", summary: "Noah suggests trying tools such as ChatGPT or Claude and describing a real business workflow to see where they might help." },
]

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
  twitter: { card: "summary_large_image", title, description },
}

export default function NoahBlanchardPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileData).replace(/</g, "\\u003c") }}
      />
      <Link href="/" className="text-sm font-semibold underline underline-offset-4">Atlantic Automations</Link>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">Noah Blanchard</h1>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        Noah Blanchard is the founder of Atlantic Automations. He builds{" "}
        <Link href="/ai-solutions-newfoundland" className="font-semibold underline underline-offset-4">AI automation for businesses in Newfoundland and Labrador</Link>.
      </p>
      <a href={linkedinUrl} className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">Noah on LinkedIn</a>
      <section aria-labelledby="episode-title" className="mt-10 rounded-2xl border border-border bg-card p-5 sm:p-8">
        <h2 id="episode-title" className="text-2xl font-semibold">Listen to Rising Voices on 100.1 BayFM</h2>
        <p className="mt-2 text-sm text-muted-foreground"><time dateTime="2026-11-27">November 27, 2026</time> · 21 minutes</p>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Sarah Parsons and Noah talk about practical ways small businesses can use AI. They cover online presence, faster responses to inquiries, and how to keep a human available when customers need one.
        </p>
        <InterviewPlayer chapters={chapters} />
        <Link href="/guides/what-to-automate-first" className="mt-5 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
          Read the guide to choosing your first business automation
        </Link>
      </section>
      <p className="mt-8 leading-relaxed text-muted-foreground">
        BayFM previously featured Noah and his work at Point Break Systems.{" "}
        <a href={bayfmArticleUrl} className="font-semibold underline underline-offset-4">Read the BayFM article</a>.
      </p>
      <p className="mt-8">
        <a href="https://redcircle.com/shows/rising-voices/ep/bd9896b9-d026-4790-ae2b-5bced3c1a021" className="font-semibold underline underline-offset-4">
          Listen to Noah’s October 2 interview on Rising Voices
        </a>
      </p>
      <p className="mt-6">
        <Link href="/case-studies/rocky-brook-acres" className="font-semibold underline underline-offset-4">See the Rocky Brook Acres booking project</Link>
      </p>
      <Link href="/#contact" className="mt-8 inline-flex min-h-11 items-center rounded-lg bg-accent px-6 py-3 font-semibold text-accent-foreground">
        Request a free call
      </Link>
    </main>
  )
}
