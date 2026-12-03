import { SiteNav } from "@/components/site-nav"
import { Hero } from "@/components/hero"
import { Qualify } from "@/components/qualify"
import { Process } from "@/components/process"
import { CaseStudies } from "@/components/case-studies"
import { Stats } from "@/components/stats"
import { FinalCta } from "@/components/final-cta"
import { SiteFooter } from "@/components/site-footer"
import { getSiteContent } from "@/lib/content"

export const dynamic = "force-dynamic"

export default async function Page() {
  const content = await getSiteContent()

  return (
    <>
      <SiteNav content={content.nav} />
      <main>
        <Hero content={content.hero} />
        <Qualify content={content.qualify} />
        <Process content={content.process} />
        <CaseStudies content={content.caseStudies} />
        <Stats content={content.stats} />
        <FinalCta content={content.finalCta} contactForm={content.contactForm} />
      </main>
      <SiteFooter />
    </>
  )
}
