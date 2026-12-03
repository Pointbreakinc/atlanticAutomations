import { put } from "@vercel/blob"
import { cookies } from "next/headers"
import { type NextRequest, NextResponse } from "next/server"

async function isAuthed() {
  const cookieStore = await cookies()
  const token = cookieStore.get("aa_admin")?.value
  return Boolean(process.env.ADMIN_PASSWORD) && token === process.env.ADMIN_PASSWORD
}

export async function POST(request: NextRequest) {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const formData = await request.formData()
    const file = formData.get("file") as File | null

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    const blob = await put(`site/${Date.now()}-${file.name}`, file, {
      access: "private",
    })

    // Private blobs aren't publicly reachable at blob.url, so images are served
    // through /api/file?pathname=... which streams them via get().
    return NextResponse.json({ url: `/api/file?pathname=${encodeURIComponent(blob.pathname)}` })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}
