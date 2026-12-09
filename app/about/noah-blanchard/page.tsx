import type { Metadata } from "next"
import Link from "next/link"

const title = "Noah Blanchard on BayFM | Atlantic Automations"
const description = "Listen to Noah Blanchard’s November 27, 2026 appearance on BayFM’s Rising Voices."
const path = "/about/noah-blanchard"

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
      <Link href="/" className="text-sm font-semibold underline underline-offset-4">Atlantic Automations</Link>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">Noah Blanchard</h1>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        Noah Blanchard builds custom business automation in Newfoundland and Labrador. His work at Point Break Systems has been featured by BayFM.
      </p>
      <section aria-labelledby="episode-title" className="mt-10 rounded-2xl border border-border bg-card p-5 sm:p-8">
        <h2 id="episode-title" className="text-2xl font-semibold">Listen to Rising Voices on 100.1 BayFM</h2>
        <p className="mt-2 text-sm text-muted-foreground"><time dateTime="2026-11-27">November 27, 2026</time> · 21 minutes</p>
        <audio
          aria-labelledby="episode-title"
          className="mt-5 w-full"
          controls
          preload="none"
          src="/media/rising-voices-2026-11-27.mp3"
        />
        <a href="/media/rising-voices-2026-11-27.mp3" className="mt-4 inline-flex text-sm underline underline-offset-4">Open the MP3</a>
      </section>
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
