"use server"

import { sql } from "@/lib/db"
import { getWebhookUrl } from "@/lib/content"

export type LeadInput = {
  name: string
  business?: string
  email: string
  phone?: string
  message?: string
}

export type SubmitResult = { ok: true } | { ok: false; error: string }

export async function submitLead(input: LeadInput): Promise<SubmitResult> {
  const name = input.name?.trim()
  const email = input.email?.trim()

  if (!name || name.length < 2) {
    return { ok: false, error: "Please enter your name." }
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please enter a valid email." }
  }

  const business = input.business?.trim() || null
  const phone = input.phone?.trim() || null
  const message = input.message?.trim() || null

  // Forward to Make.com webhook first; record whether it succeeded.
  let forwarded = false
  const webhook = await getWebhookUrl()
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          business,
          email,
          phone,
          message,
          submittedAt: new Date().toISOString(),
        }),
      })
      forwarded = res.ok
    } catch {
      forwarded = false
    }
  }

  // Always keep an internal copy as the fallback source of truth.
  try {
    await sql`
      INSERT INTO leads (name, business, email, phone, message, forwarded)
      VALUES (${name}, ${business}, ${email}, ${phone}, ${message}, ${forwarded})
    `
  } catch {
    // If the DB write fails but the webhook succeeded, the lead is still delivered.
    if (!forwarded) {
      return { ok: false, error: "Something went wrong. Please try again." }
    }
  }

  return { ok: true }
}
