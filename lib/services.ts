export type Service = {
  slug: string
  name: string
  description: string
  headline: string
  introduction: string
  outcomes: string[]
  proof: string
  questions: { question: string; answer: string }[]
}

export const services: Service[] = [
  {
    slug: "lead-follow-up",
    name: "Lead follow-up automation",
    description: "Respond to new inquiries, qualify prospects and keep follow-up moving without relying on manual reminders.",
    headline: "Lead follow-up automation for Atlantic Canadian businesses",
    introduction: "Bring calls, website inquiries and follow-up into one clear workflow so your team can focus on the prospects ready for a real conversation.",
    outcomes: ["Faster first responses", "Consistent follow-up", "Clear lead routing", "Fewer inquiries slipping through the cracks"],
    proof: "For Canadian Rack Technologies, Atlantic Automations built an AI voice receptionist that answers calls, qualifies each lead and routes it to the right person.",
    questions: [
      { question: "Can this work with phone and website leads?", answer: "Yes. The workflow can be designed around the inquiry channels and tools your business already uses." },
      { question: "Will leads still reach a real person?", answer: "Yes. The system can qualify and organize inquiries before routing the right conversations to your team." },
    ],
  },
  {
    slug: "booking-automation",
    name: "Booking automation",
    description: "Connect availability, payments, reservations and guest communication in one workflow.",
    headline: "Booking automation for hospitality businesses in Atlantic Canada",
    introduction: "Reduce repetitive booking administration by connecting your direct website, payment flow, calendars and internal tools.",
    outcomes: ["Direct online bookings", "Connected calendar availability", "Automated reservation entry", "Less manual guest follow-up"],
    proof: "Atlantic Automations built direct booking systems for Rocky Brook Acres and Cache Rapids Vacation Rentals, including online payments, calendar synchronization and custom administration tools.",
    questions: [
      { question: "Can the system connect with Airbnb or Booking.com?", answer: "Calendar and reservation connections depend on the channels and access available. We review each platform during discovery before recommending the workflow." },
      { question: "Can guests pay when they book?", answer: "Yes. A booking flow can include online payment when that fits the property and payment provider." },
    ],
  },
  {
    slug: "job-costing-invoicing",
    name: "Job costing and invoicing automation",
    description: "Reuse project information across job costs, calculations and invoices with less repetitive data entry.",
    headline: "Job costing and invoicing automation for service businesses",
    introduction: "Turn the information your team already records into a smoother workflow for calculations, job tracking and invoicing.",
    outcomes: ["Fewer repeated calculations", "Consistent job records", "Faster invoice preparation", "Clearer project information"],
    proof: "We map the way your team currently estimates, records costs and prepares invoices, then build the system around that real operating process.",
    questions: [
      { question: "Do we need to replace our current software?", answer: "That depends on the tools you use and the access they provide. We review the current workflow before recommending what should connect or change." },
      { question: "Can the system handle our own calculations?", answer: "Yes. Custom calculations and business rules can be included after they are mapped and verified with your team." },
    ],
  },
]

export function getService(slug: string) {
  return services.find((service) => service.slug === slug)
}
