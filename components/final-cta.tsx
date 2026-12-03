import { ContactForm } from "@/components/contact-form"
import type { ContactFormContent, FinalCtaContent } from "@/lib/content"

export function FinalCta({
  content,
  contactForm,
}: {
  content: FinalCtaContent
  contactForm: ContactFormContent
}) {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-2xl px-5 py-14 sm:py-24">
        <div className="text-center">
          <h2 className="font-sans text-2xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl">
            {content.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            {content.subheading}
          </p>
        </div>
        <div className="mt-8 sm:mt-10">
          <ContactForm content={contactForm} />
        </div>
      </div>
    </section>
  )
}
