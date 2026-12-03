const questions = [
  {
    question: 'What can Atlantic Automations automate?',
    answer:
      'We build custom systems for repetitive work such as lead follow-up, guest bookings, job costing, invoicing, scheduling and data entry.',
  },
  {
    question: 'Who does Atlantic Automations work with?',
    answer:
      'We work with businesses across Atlantic Canada. Every system is built around the company\'s existing workflow and biggest operational bottleneck.',
  },
  {
    question: 'How does a custom automation project start?',
    answer:
      'It starts with a free 30-minute consultation. We review your workflow, identify the manual work costing the most time or money and map out the first system worth building.',
  },
  {
    question: 'Will the system fit the tools we already use?',
    answer:
      'That is part of the discovery call. We review the tools and processes your team already uses before recommending how the new system should work.',
  },
]

export function FrequentlyAskedQuestions() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }

  return (
    <section aria-labelledby="faq-heading" className="border-t border-border">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <div className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
        <h2 id="faq-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Frequently asked questions
        </h2>
        <div className="mt-7 divide-y divide-border border-y border-border">
          {questions.map(({ question, answer }) => (
            <details key={question} className="group py-5">
              <summary className="cursor-pointer list-none pr-8 font-semibold marker:content-none">
                {question}
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
