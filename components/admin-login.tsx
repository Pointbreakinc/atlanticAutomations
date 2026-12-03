"use client"

import { useActionState } from "react"

type State = { error: string } | void

export function AdminLogin({
  action,
}: {
  action: (prev: unknown, formData: FormData) => Promise<State>
}) {
  const [state, formAction, pending] = useActionState(action, undefined)

  return (
    <form action={formAction} className="mt-6 space-y-3">
      <input
        name="password"
        type="password"
        required
        autoFocus
        placeholder="Password"
        className="w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/30"
      />
      {state && "error" in state ? <p className="text-sm text-destructive">{state.error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-accent px-4 py-2.5 font-sans font-semibold text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Checking..." : "Enter"}
      </button>
    </form>
  )
}
