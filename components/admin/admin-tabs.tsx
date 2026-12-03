"use client"

import type { ReactNode } from "react"
import { useState } from "react"

export function AdminTabs({ leads, content }: { leads: ReactNode; content: ReactNode }) {
  const [tab, setTab] = useState<"leads" | "content">("leads")

  return (
    <div>
      <div className="flex gap-2 border-b border-border">
        <button
          onClick={() => setTab("leads")}
          className={`px-4 py-2.5 text-sm font-medium transition-colors ${
            tab === "leads" ? "border-b-2 border-accent text-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Leads
        </button>
        <button
          onClick={() => setTab("content")}
          className={`px-4 py-2.5 text-sm font-medium transition-colors ${
            tab === "content"
              ? "border-b-2 border-accent text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Site content
        </button>
      </div>
      <div className="mt-6">
        {tab === "leads" ? leads : null}
        {tab === "content" ? content : null}
      </div>
    </div>
  )
}
