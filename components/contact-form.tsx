"use client"

import type React from "react"
import { useState } from "react"
import { submitLead } from "@/app/actions/leads"
import type { ContactFormContent } from "@/lib/content"

export function ContactForm({ content }: { content: ContactFormContent }) {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle")
  const [error, setError] = useState("")

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("loading")
    setError("")
    const fd = new FormData(e.currentTarget)
    const res = await submitLead({
      name: String(fd.get("name") ?? ""),
      business: String(fd.get("business") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      message: String(fd.get("message") ?? ""),
    })
    if (res.ok) {
      setStatus("done")
    } else {
      setStatus("error")
      setError(res.error)
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm sm:p-8">
        <h3 className="font-sans text-xl font-semibold text-foreground text-balance sm:text-2xl">
          {content.successHeading}
        </h3>
        <p className="mt-3 text-muted-foreground leading-relaxed">{content.successSubtext}</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" required autoComplete="name" />
        <Field label="Business" name="business" autoComplete="organization" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className="mt-4">
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
          {content.messageLabel}
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-base text-foreground outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/30 sm:py-2 sm:text-sm"
          placeholder={content.messagePlaceholder}
        />
      </div>

      {status === "error" && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-6 w-full rounded-lg bg-accent px-6 py-3.5 font-sans text-base font-semibold text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === "loading" ? "Sending..." : content.submitLabel}
      </button>
      <p className="mt-3 text-center text-sm text-muted-foreground">{content.noteText}</p>
    </form>
  )
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
}: {
  label: string
  name: string
  type?: string
  required?: boolean
  autoComplete?: string
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-base text-foreground outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/30 sm:py-2 sm:text-sm"
      />
    </div>
  )
}
