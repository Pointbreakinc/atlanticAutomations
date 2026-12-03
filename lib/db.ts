import { neon } from "@neondatabase/serverless"

export const sql = neon(process.env.DATABASE_URL!)

export type Lead = {
  id: number
  name: string
  business: string | null
  email: string
  phone: string | null
  message: string | null
  forwarded: boolean
  created_at: string
}
