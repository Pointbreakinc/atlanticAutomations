import { SiteNav } from "@/components/site-nav"
import { Hero } from "@/components/hero"
import { Qualify } from "@/components/qualify"
import { Process } from "@/components/process"
import { CaseStudies } from "@/components/case-studies"
import { Stats } from "@/components/stats"
import { FinalCta } from "@/components/final-cta"
import { SiteFooter } from "@/components/site-footer"
import { getSiteContent } from "@/lib/content"
import { Services } from "@/components/services"
import { FrequentlyAskedQuestions } from "@/components/frequently-asked-questions"

import Link from "next/link"

export const dynamic = "force-dynamic"

export default async function Page() {
  const content = await getSiteContent()

  return (
    <>
      <SiteNav content={content.nav} />
      <main>
        <Hero content={content.hero} />
        <Services />
        <div id="case-studies" className="scroll-mt-20">
          <CaseStudies content={content.caseStudies} />
        </div>
        <aside aria-label="BayFM interview" className="mx-auto max-w-5xl px-5 pb-8">
          <Link href="/about/noah-blanchard#episode-title" className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">
            Listen to Noah Blanchard on BayFM
          </Link>
        </aside>
        <Qualify content={content.qualify} />
        <Process content={content.process} />
        <Stats content={content.stats} />
        <FrequentlyAskedQuestions />
        <FinalCta content={content.finalCta} contactForm={content.contactForm} />
      </main>
      <SiteFooter />
    </>
  )
}
