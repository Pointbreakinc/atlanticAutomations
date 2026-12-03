import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-5 py-7 text-center sm:px-6 sm:py-8">
        <p className="text-sm text-muted-foreground">
          {"© "}
          {new Date().getFullYear()} Atlantic Automations
        </p>
        <Link
          href="/admin"
          className="text-xs text-muted-foreground/70 underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          Admin
        </Link>
      </div>
    </footer>
  )
}
