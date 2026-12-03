"use client"

import type { FormEvent, ReactNode } from "react"
import { useState } from "react"

type Result = { ok: true } | { error: string } | undefined

export function SectionForm({
  title,
  description,
  section,
  children,
}: {
  title: string
  description?: string
  section: string
  children: ReactNode
}) {
  const [state, setState] = useState<Result>(undefined)
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    setState(undefined)

    try {
      const formData = new FormData(event.currentTarget)
      formData.set("section", section)

      const res = await fetch("/api/content", { method: "POST", body: formData })
      const json = (await res.json()) as Result

      setState(res.ok ? json : { error: (json as { error?: string })?.error ?? "Failed to save. Try again." })
    } catch {
      setState({ error: "Failed to save. Try again." })
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-sans text-lg font-semibold text-foreground">{title}</h2>
          {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
        </div>
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {pending ? "Saving..." : "Save"}
        </button>
      </div>
      <div className="mt-5 space-y-4">{children}</div>
      {state && "error" in state ? <p className="mt-3 text-sm text-destructive">{state.error}</p> : null}
      {state && "ok" in state ? <p className="mt-3 text-sm text-accent">Saved.</p> : null}
    </form>
  )
}
