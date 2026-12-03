"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { sql } from "@/lib/db"
import type { Lead } from "@/lib/db"

const COOKIE = "aa_admin"

export async function login(_prev: unknown, formData: FormData): Promise<{ error: string } | void> {
  const password = String(formData.get("password") ?? "")
  const expected = process.env.ADMIN_PASSWORD

  if (!expected || password !== expected) {
    return { error: "Incorrect password." }
  }

  const jar = await cookies()
  jar.set(COOKIE, expected, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  })
  redirect("/admin")
}

export async function logout() {
  const jar = await cookies()
  jar.delete(COOKIE)
  redirect("/admin")
}

export async function isAuthed(): Promise<boolean> {
  const jar = await cookies()
  const token = jar.get(COOKIE)?.value
  return Boolean(process.env.ADMIN_PASSWORD) && token === process.env.ADMIN_PASSWORD
}

export async function getLeads(): Promise<Lead[]> {
  if (!(await isAuthed())) return []
  const rows = await sql`
    SELECT id, name, business, email, phone, message, forwarded, created_at
    FROM leads
    ORDER BY created_at DESC
  `
  return rows as Lead[]
}
