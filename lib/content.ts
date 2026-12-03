import { sql } from "@/lib/db"

export type NavContent = { name: string; logoUrl: string; tagline: string; ctaLabel: string }
export type HeroContent = { eyebrow: string; headline: string; subheadline: string; ctaLabel: string }
export type QualifyContent = { heading: string; pains: string[]; closing: string }
export type ProcessContent = { heading: string; steps: string[]; guarantee: string }
export type CaseStudyItem = { business: string; image: string; result: string }
export type CaseStudiesContent = { heading: string; items: CaseStudyItem[] }
export type StatItem = { value: string; label: string }
export type StatsContent = { items: StatItem[] }
export type ContactFormContent = {
  noteText: string
  submitLabel: string
  messageLabel: string
  messagePlaceholder: string
  successHeading: string
  successSubtext: string
}
export type FinalCtaContent = { heading: string; subheading: string }
export type SettingsContent = { webhookUrl: string }

export type SiteContent = {
  nav: NavContent
  hero: HeroContent
  qualify: QualifyContent
  process: ProcessContent
  caseStudies: CaseStudiesContent
  stats: StatsContent
  contactForm: ContactFormContent
  finalCta: FinalCtaContent
  settings: SettingsContent
}

export const DEFAULT_CONTENT: SiteContent = {
  nav: {
    name: "Atlantic Automations",
    logoUrl: "/images/aa-logo.png",
    tagline: "The foundation every business needs",
    ctaLabel: "Book a free call",
  },
  hero: {
    eyebrow: "The foundation every business needs",
    headline: "You've built a good business. Now let's make it run without you in every room.",
    subheadline:
      "Custom automations that give Atlantic Canada business owners their time back and put more money on the bottom line, by fixing the manual work you've just gotten used to.",
    ctaLabel: "Book my free call",
  },
  qualify: {
    heading: "Sound familiar?",
    pains: [
      "Doing things manually because that's how it's always been done",
      "Losing hours every week to work a system could handle",
      "Leads and follow-ups slipping through the cracks",
      "Growth stalling because everything runs through you",
    ],
    closing:
      "Just because you've always done it this way doesn't mean it's the best way. You don't need more hours. You need systems doing the work for you.",
  },
  process: {
    heading: "How it works",
    steps: [
      "We hop on a call",
      "We break down your business",
      "We find the biggest pain point we can solve",
      "We build a custom-tailored solution",
      "We build it out to save you time and make you more money",
    ],
    guarantee: "If it won't save you time or make you money, we won't build it.",
  },
  caseStudies: {
    heading: "Real businesses. Real results.",
    items: [
      {
        business: "Bungay Renos",
        image: "/images/case-bungay.png",
        result: "10 hours a week back. Job costs roll up automatically instead of eating Dawn's evenings.",
      },
      {
        business: "Rocky Brook Acres",
        image: "/images/case-rockybrook.png",
        result: "The calendar fills itself. Inquiries turn into booked, paid appointments with no manual chasing.",
      },
      {
        business: "ReMax",
        image: "/images/case-remax.png",
        result: "Every new lead is followed up in minutes, so warm buyers never go cold.",
      },
    ],
  },
  stats: {
    items: [
      { value: "Dozens", label: "Atlantic businesses helped" },
      { value: "100s of $K", label: "Added to clients' bottom lines" },
      { value: "10+ hrs", label: "Saved per week, per business" },
      { value: "Custom", label: "Every build, never a template" },
    ],
  },
  contactForm: {
    noteText: "Free 30-minute call. No pressure, no jargon, just a plan.",
    submitLabel: "Book my free call",
    messageLabel: "What do you want to automate?",
    messagePlaceholder: "Missed calls, follow-ups, scheduling...",
    successHeading: "Got it. I'll be in touch within one business day.",
    successSubtext: "Check your inbox for a note from me to book your free 30-minute call.",
  },
  finalCta: {
    heading: "Let's find the one thing worth automating, free.",
    subheading:
      "Book a free call and we'll break down your business, find your biggest time-and-money leak, and map out exactly how to fix it. You keep the plan either way.",
  },
  settings: {
    webhookUrl: process.env.MAKE_WEBHOOK_URL ?? "",
  },
}

export async function getSiteContent(): Promise<SiteContent> {
  const rows = (await sql`SELECT key, data FROM site_content`) as { key: string; data: unknown }[]
  const stored = new Map(rows.map((r) => [r.key, r.data]))

  const merged = {} as SiteContent
  for (const key of Object.keys(DEFAULT_CONTENT) as (keyof SiteContent)[]) {
    const dbValue = stored.get(key)
    merged[key] = { ...DEFAULT_CONTENT[key], ...(dbValue && typeof dbValue === "object" ? dbValue : {}) } as never
  }
  return merged
}

// Lightweight accessor for server actions that only need the webhook URL,
// so submitLead doesn't have to load and merge the entire site content object.
export async function getWebhookUrl(): Promise<string> {
  const rows = (await sql`SELECT data FROM site_content WHERE key = 'settings'`) as { data: unknown }[]
  const stored = rows[0]?.data as Partial<SettingsContent> | undefined
  const url = stored?.webhookUrl?.trim()
  return url || process.env.MAKE_WEBHOOK_URL || ""
}
