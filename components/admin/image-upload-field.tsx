"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"

export function ImageUploadField({
  name,
  label,
  defaultValue,
}: {
  name: string
  label: string
  defaultValue: string
}) {
  const [url, setUrl] = useState(defaultValue)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")

  async function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setPending(true)
    setError("")
    try {
      const body = new FormData()
      body.append("file", file)
      const res = await fetch("/api/upload", { method: "POST", body })
      if (!res.ok) throw new Error("Upload failed")
      const data = await res.json()
      setUrl(data.url)
    } catch {
      setError("Upload failed. Try again.")
    } finally {
      setPending(false)
    }
  }

  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-foreground">{label}</label>
      <input type="hidden" name={name} value={url} />
      <div className="flex items-center gap-3">
        {url ? (
          <Image
            src={url || "/placeholder.svg"}
            alt=""
            width={56}
            height={56}
            className="h-14 w-14 rounded-lg border border-border object-cover"
          />
        ) : null}
        <input
          type="file"
          accept="image/*"
          onChange={onChange}
          disabled={pending}
          className="text-sm text-muted-foreground file:mr-3 file:rounded-lg file:border file:border-border file:bg-secondary file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-foreground"
        />
        {pending ? <span className="text-xs text-muted-foreground">Uploading...</span> : null}
      </div>
      {error ? <p className="mt-1.5 text-xs text-destructive">{error}</p> : null}
    </div>
  )
}
