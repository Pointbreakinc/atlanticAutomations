"use client"

import type { SiteContent } from "@/lib/content"
import { SectionForm } from "@/components/admin/section-form"
import { ImageUploadField } from "@/components/admin/image-upload-field"
import { TextField, TextAreaField } from "@/components/admin/fields"
import { CaseStudiesForm } from "@/components/admin/case-studies-form"

export function ContentEditor({ content }: { content: SiteContent }) {
  return (
    <div className="space-y-6">
      <SectionForm title="Nav & brand" section="nav">
        <ImageUploadField name="logoUrl" label="Logo" defaultValue={content.nav.logoUrl} />
        <TextField name="name" label="Business name" defaultValue={content.nav.name} />
        <TextField name="tagline" label="Tagline" defaultValue={content.nav.tagline} />
        <TextField name="ctaLabel" label="Nav button text" defaultValue={content.nav.ctaLabel} />
      </SectionForm>

      <SectionForm title="Hero" section="hero">
        <TextField name="eyebrow" label="Eyebrow text" defaultValue={content.hero.eyebrow} />
        <TextAreaField name="headline" label="Headline" defaultValue={content.hero.headline} rows={2} />
        <TextAreaField name="subheadline" label="Subheadline" defaultValue={content.hero.subheadline} rows={3} />
        <TextField name="ctaLabel" label="Button text" defaultValue={content.hero.ctaLabel} />
      </SectionForm>

      <SectionForm title="Sound familiar (pain points)" section="qualify">
        <TextField name="heading" label="Heading" defaultValue={content.qualify.heading} />
        <TextAreaField
          name="pains"
          label="Pain points (one per line)"
          defaultValue={content.qualify.pains.join("\n")}
          rows={4}
        />
        <TextAreaField name="closing" label="Closing line" defaultValue={content.qualify.closing} rows={2} />
      </SectionForm>

      <SectionForm title="How it works" section="process">
        <TextField name="heading" label="Heading" defaultValue={content.process.heading} />
        <TextAreaField
          name="steps"
          label="Steps (one per line)"
          defaultValue={content.process.steps.join("\n")}
          rows={5}
        />
        <TextAreaField name="guarantee" label="Guarantee line" defaultValue={content.process.guarantee} rows={2} />
      </SectionForm>

      <CaseStudiesForm heading={content.caseStudies.heading} items={content.caseStudies.items} />

      <SectionForm title="Stats" section="stats">
        {content.stats.items.map((stat, i) => (
          <div key={i} className="grid gap-3 sm:grid-cols-2">
            <TextField name={`value_${i}`} label={`Stat ${i + 1} value`} defaultValue={stat.value} />
            <TextField name={`label_${i}`} label={`Stat ${i + 1} label`} defaultValue={stat.label} />
          </div>
        ))}
      </SectionForm>

      <SectionForm title="Contact form" section="contactForm">
        <TextField name="messageLabel" label="Message field label" defaultValue={content.contactForm.messageLabel} />
        <TextField
          name="messagePlaceholder"
          label="Message placeholder"
          defaultValue={content.contactForm.messagePlaceholder}
        />
        <TextField name="submitLabel" label="Submit button text" defaultValue={content.contactForm.submitLabel} />
        <TextField name="noteText" label="Note under button" defaultValue={content.contactForm.noteText} />
        <TextField name="successHeading" label="Success heading" defaultValue={content.contactForm.successHeading} />
        <TextAreaField
          name="successSubtext"
          label="Success subtext"
          defaultValue={content.contactForm.successSubtext}
          rows={2}
        />
      </SectionForm>

      <SectionForm title="Final CTA" section="finalCta">
        <TextField name="heading" label="Heading" defaultValue={content.finalCta.heading} />
        <TextAreaField name="subheading" label="Subheading" defaultValue={content.finalCta.subheading} rows={3} />
      </SectionForm>

      <SectionForm
        title="Webhook"
        description="Every form submission is forwarded here (e.g. a Make.com scenario). Leave blank to disable forwarding; submissions are always saved as leads either way."
        section="settings"
      >
        <TextField
          name="webhookUrl"
          label="Webhook URL"
          defaultValue={content.settings.webhookUrl}
          placeholder="https://hook.us1.make.com/..."
        />
      </SectionForm>
    </div>
  )
}
