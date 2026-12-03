"use client"

import type { FormEvent } from "react"
import { useState } from "react"
import type { CaseStudyItem } from "@/lib/content"
import { ImageUploadField } from "@/components/admin/image-upload-field"
import { TextField, TextAreaField } from "@/components/admin/fields"

type Result = { ok: true } | { error: string } | undefined

export function CaseStudiesForm({
  heading,
  items,
}: {
  heading: string
  items: CaseStudyItem[]
}) {
  const [state, setState] = useState<Result>(undefined)
  const [pending, setPending] = useState(false)
  const [rows, setRows] = useState<(CaseStudyItem & { key: number })[]>(
    items.map((item, i) => ({ ...item, key: i })),
  )
  const nextKey = useState({ current: items.length })[0]

  function addRow() {
    setRows((prev) => [...prev, { business: "", image: "", result: "", key: nextKey.current++ }])
  }

  function removeRow(key: number) {
    setRows((prev) => prev.filter((r) => r.key !== key))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    setState(undefined)

    try {
      const formData = new FormData(event.currentTarget)
      formData.set("section", "caseStudies")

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
        <h2 className="font-sans text-lg font-semibold text-foreground">Case studies</h2>
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {pending ? "Saving..." : "Save"}
        </button>
      </div>

      <div className="mt-5 space-y-4">
        <input type="hidden" name="count" value={rows.length} />
        <TextField name="heading" label="Heading" defaultValue={heading} />

        {rows.map((item, i) => (
          <div key={item.key} className="rounded-xl border border-border p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-foreground">Case {i + 1}</p>
              <button
                type="button"
                onClick={() => removeRow(item.key)}
                className="text-xs font-medium text-destructive hover:underline"
              >
                Remove
              </button>
            </div>
            <div className="space-y-3">
              <ImageUploadField name={`image_${i}`} label="Image" defaultValue={item.image} />
              <TextField name={`business_${i}`} label="Business name" defaultValue={item.business} />
              <TextAreaField name={`result_${i}`} label="Result" defaultValue={item.result} rows={2} />
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addRow}
          className="w-full rounded-lg border border-dashed border-border py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-accent hover:text-accent"
        >
          + Add case study
        </button>
      </div>

      {state && "error" in state ? <p className="mt-3 text-sm text-destructive">{state.error}</p> : null}
      {state && "ok" in state ? <p className="mt-3 text-sm text-accent">Saved.</p> : null}
    </form>
  )
}
