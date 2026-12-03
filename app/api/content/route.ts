import { type NextRequest, NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import { cookies } from "next/headers"
import { sql } from "@/lib/db"

const COOKIE = "aa_admin"

async function isAuthed(): Promise<boolean> {
  const jar = await cookies()
  const token = jar.get(COOKIE)?.value
  return Boolean(process.env.ADMIN_PASSWORD) && token === process.env.ADMIN_PASSWORD
}

function linesToList(value: FormDataEntryValue | null): string[] {
  return String(value ?? "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean)
}

function parse(section: string, formData: FormData): unknown {
  switch (section) {
    case "nav":
      return {
        name: String(formData.get("name") ?? ""),
        logoUrl: String(formData.get("logoUrl") ?? ""),
        tagline: String(formData.get("tagline") ?? ""),
        ctaLabel: String(formData.get("ctaLabel") ?? ""),
      }
    case "hero":
      return {
        eyebrow: String(formData.get("eyebrow") ?? ""),
        headline: String(formData.get("headline") ?? ""),
        subheadline: String(formData.get("subheadline") ?? ""),
        ctaLabel: String(formData.get("ctaLabel") ?? ""),
      }
    case "qualify":
      return {
        heading: String(formData.get("heading") ?? ""),
        pains: linesToList(formData.get("pains")),
        closing: String(formData.get("closing") ?? ""),
      }
    case "process":
      return {
        heading: String(formData.get("heading") ?? ""),
        steps: linesToList(formData.get("steps")),
        guarantee: String(formData.get("guarantee") ?? ""),
      }
    case "caseStudies": {
      const count = Number(formData.get("count") ?? 0)
      const items = Array.from({ length: count })
        .map((_, i) => ({
          business: String(formData.get(`business_${i}`) ?? ""),
          result: String(formData.get(`result_${i}`) ?? ""),
          image: String(formData.get(`image_${i}`) ?? ""),
        }))
        .filter((item) => item.business || item.result || item.image)
      return { heading: String(formData.get("heading") ?? ""), items }
    }
    case "stats": {
      const items = Array.from({ length: 4 }).map((_, i) => ({
        value: String(formData.get(`value_${i}`) ?? ""),
        label: String(formData.get(`label_${i}`) ?? ""),
      }))
      return { items }
    }
    case "contactForm":
      return {
        noteText: String(formData.get("noteText") ?? ""),
        submitLabel: String(formData.get("submitLabel") ?? ""),
        messageLabel: String(formData.get("messageLabel") ?? ""),
        messagePlaceholder: String(formData.get("messagePlaceholder") ?? ""),
        successHeading: String(formData.get("successHeading") ?? ""),
        successSubtext: String(formData.get("successSubtext") ?? ""),
      }
    case "finalCta":
      return {
        heading: String(formData.get("heading") ?? ""),
        subheading: String(formData.get("subheading") ?? ""),
      }
    case "settings":
      return {
        webhookUrl: String(formData.get("webhookUrl") ?? "").trim(),
      }
    default:
      return null
  }
}

export async function POST(request: NextRequest) {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 })
  }

  try {
    const formData = await request.formData()
    const section = String(formData.get("section") ?? "")
    const data = parse(section, formData)

    if (!section || data === null) {
      return NextResponse.json({ error: "Unknown section." }, { status: 400 })
    }

    await sql`
      INSERT INTO site_content (key, data, updated_at)
      VALUES (${section}, ${JSON.stringify(data)}::jsonb, now())
      ON CONFLICT (key) DO UPDATE SET data = EXCLUDED.data, updated_at = now()
    `

    revalidatePath("/")
    revalidatePath("/admin")

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("[v0] content save error:", error)
    return NextResponse.json({ error: "Failed to save. Try again." }, { status: 500 })
  }
}
