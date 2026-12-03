import { isAuthed, getLeads, login, logout } from "@/app/actions/admin"
import { AdminLogin } from "@/components/admin-login"
import { AdminTabs } from "@/components/admin/admin-tabs"
import { ContentEditor } from "@/components/admin/content-editor"
import { getSiteContent } from "@/lib/content"
import type { Lead } from "@/lib/db"

export const dynamic = "force-dynamic"

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-CA", {
    dateStyle: "medium",
    timeStyle: "short",
  })
}

function LeadsList({ leads }: { leads: Lead[] }) {
  return (
    <div>
      <p className="text-sm text-muted-foreground">
        {leads.length} {leads.length === 1 ? "submission" : "submissions"}. A fallback copy of every form entry.
      </p>
      {leads.length === 0 ? (
        <p className="mt-6 rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">
          No leads yet.
        </p>
      ) : (
        <div className="mt-6 space-y-4">
          {leads.map((lead) => (
            <article key={lead.id} className="rounded-xl border border-border bg-card p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-sans font-semibold text-foreground">
                  {lead.name}
                  {lead.business ? <span className="text-muted-foreground"> &middot; {lead.business}</span> : null}
                </p>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    lead.forwarded ? "bg-accent/10 text-accent" : "bg-destructive/10 text-destructive"
                  }`}
                >
                  {lead.forwarded ? "Sent to Make.com" : "Fallback only"}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
                <a href={`mailto:${lead.email}`} className="text-foreground underline underline-offset-2">
                  {lead.email}
                </a>
                {lead.phone ? <span>{lead.phone}</span> : null}
                <span>{formatDate(lead.created_at)}</span>
              </div>
              {lead.message ? (
                <p className="mt-3 text-sm leading-relaxed text-foreground text-pretty">{lead.message}</p>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default async function AdminPage() {
  const authed = await isAuthed()

  if (!authed) {
    return (
      <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-5">
        <h1 className="font-sans text-2xl font-semibold text-foreground">Admin</h1>
        <p className="mt-2 text-sm text-muted-foreground">Enter the password to manage the site.</p>
        <AdminLogin action={login} />
      </main>
    )
  }

  const [leads, content] = await Promise.all([getLeads(), getSiteContent()])

  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-sans text-2xl font-semibold text-foreground">Admin</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage leads and everything on the site.</p>
        </div>
        <form action={logout}>
          <button className="rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary">
            Log out
          </button>
        </form>
      </div>

      <div className="mt-8">
        <AdminTabs leads={<LeadsList leads={leads} />} content={<ContentEditor content={content} />} />
      </div>
    </main>
  )
}
